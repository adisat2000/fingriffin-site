import { annuityToday, cardFixed, cardMinimum, emi, payDown, runway, sipValue } from '../lib/finance';
import type { PartnerId } from './partners';

export interface Field {
  id: string;
  label: string;
  unit: '₹' | '%' | 'years';
  value: number;
  min: number;
  max: number;
  step: number;
  hint?: string;
}
export interface Result {
  label: string;
  value: string;
  sentence: string;
  /** Drawn as comparable bars, longest first in scale. */
  bars: { label: string; amount: number; text: string }[];
  rows: { label: string; text: string }[];
}
export interface Calculator {
  id: string;
  title: string;
  question: string;
  description: string;
  fields: Field[];
  assumptions: string[];
  guide: string;
  partners: PartnerId[];
  compute: (v: Record<string, number>) => Result;
}

export const rupees = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const short = (n: number) => {
  const trim = (x: number) => x.toFixed(2).replace(/\.?0+$/, '');
  if (n >= 99.995e5) return `₹${trim(n / 1e7)} crore`;
  if (n >= 1e5) return `₹${trim(n / 1e5)} lakh`;
  return rupees(n);
};
export const span = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const part = (n: number, w: string) => (n ? `${n} ${w}${n === 1 ? '' : 's'}` : '');
  return [part(y, 'year'), part(m, 'month')].filter(Boolean).join(' ') || 'less than a month';
};
const bar = (label: string, amount: number) => ({ label, amount, text: short(amount) });

export const calculators: Calculator[] = [
  {
    id: 'loan-prepayment',
    title: 'EMI and prepayment calculator',
    question: 'What does paying a little extra save?',
    description:
      'Work out the EMI on a loan, the total interest, and how much time and money a small extra monthly payment saves.',
    fields: [
      { id: 'principal', label: 'Loan amount', unit: '₹', value: 5000000, min: 10000, max: 200000000, step: 10000 },
      { id: 'rate', label: 'Interest rate', unit: '%', value: 8.5, min: 0, max: 40, step: 0.05, hint: 'Per year' },
      { id: 'years', label: 'Loan term', unit: 'years', value: 20, min: 1, max: 40, step: 1 },
      { id: 'extra', label: 'Extra paid each month', unit: '₹', value: 5000, min: 0, max: 10000000, step: 500 },
    ],
    assumptions: [
      'The interest rate stays the same for the whole term. Floating rates will not.',
      'The extra amount goes to principal every month, and the lender shortens the term and keeps the EMI unchanged.',
    ],
    guide: 'home-loan-prepayment',
    partners: ['bankbazaar'],
    compute: ({ principal, rate, years, extra }) => {
      const payment = emi(principal, rate, years * 12);
      const plain = payment * years * 12 - principal;
      const fast = payDown(principal, rate, payment + extra);
      const interest = extra > 0 ? (fast.interest ?? plain) : plain;
      const months = extra > 0 ? (fast.months ?? years * 12) : years * 12;
      const saved = Math.max(0, plain - interest);
      return {
        label: 'Interest saved',
        value: short(saved),
        sentence:
          extra > 0
            ? `Your EMI is ${rupees(payment)}. Adding ${rupees(extra)} a month clears the loan ${span(years * 12 - months)} early.`
            : `Your EMI is ${rupees(payment)}. Add a monthly extra to see what it saves.`,
        bars: [bar('Interest on the EMI alone', plain), bar('Interest with the extra', interest)],
        rows: [
          { label: 'EMI', text: rupees(payment) },
          { label: 'Loan cleared in', text: span(months) },
          { label: 'Total repaid with the extra', text: rupees(principal + interest) },
        ],
      };
    },
  },
  {
    id: 'credit-card-minimum',
    title: 'Credit card minimum due calculator',
    question: 'What does paying only the minimum cost?',
    description:
      'See how long a credit card balance lasts if you pay only the minimum due, and what a fixed monthly payment changes.',
    fields: [
      { id: 'balance', label: 'Balance on the card', unit: '₹', value: 100000, min: 1000, max: 10000000, step: 1000 },
      { id: 'rate', label: 'Interest rate', unit: '%', value: 3.5, min: 0.5, max: 5, step: 0.05, hint: 'Per month, from your statement' },
      { id: 'minimum', label: 'Minimum due', unit: '%', value: 5, min: 1, max: 50, step: 0.5, hint: 'Share of the balance, on top of interest' },
      { id: 'fixed', label: 'Fixed payment instead', unit: '₹', value: 10000, min: 500, max: 10000000, step: 500, hint: 'Per month' },
    ],
    assumptions: [
      'You stop spending on the card, and never pay late.',
      'The minimum is the share of the balance you entered (at least ₹200) plus that month’s interest and GST. Issuers differ, so check your card’s terms.',
      '18% GST is added to interest. Late fees are not included.',
    ],
    guide: 'credit-card-minimum-due',
    partners: ['paisabazaar', 'bankbazaar'],
    compute: ({ balance, rate, minimum, fixed }) => {
      const min = cardMinimum(balance, rate, minimum);
      const fix = cardFixed(balance, rate, fixed);
      const clears = fix.months !== null && fix.interest !== null;
      return {
        label: 'Cost of paying only the minimum',
        value: short(min.cost),
        sentence: clears
          ? `The minimum takes ${span(min.months)} to clear the card. ${rupees(fixed)} a month takes ${span(fix.months!)}.`
          : `The minimum takes ${span(min.months)} to clear the card. ${rupees(fixed)} a month never clears it, because interest and GST come to more than that.`,
        bars: [
          bar('Interest and GST, minimum only', min.cost),
          ...(clears ? [bar('Interest and GST, fixed payment', fix.interest!)] : []),
        ],
        rows: [
          { label: 'First month’s interest and GST', text: rupees(balance * (rate / 100) * 1.18) },
          { label: 'Yearly rate before GST', text: `${(rate * 12).toFixed(1)}%` },
          { label: 'Total paid on minimums', text: rupees(balance + min.cost) },
        ],
      };
    },
  },
  {
    id: 'sip-real-returns',
    title: 'SIP calculator with fees and inflation',
    question: 'What will the SIP be worth in today’s money?',
    description:
      'A SIP calculator that takes off yearly costs and inflation, so the final number is one you can compare with prices today.',
    fields: [
      { id: 'monthly', label: 'Monthly investment', unit: '₹', value: 20000, min: 100, max: 10000000, step: 500 },
      { id: 'years', label: 'Years invested', unit: 'years', value: 20, min: 1, max: 50, step: 1 },
      { id: 'gross', label: 'Return before costs', unit: '%', value: 11, min: 0, max: 30, step: 0.5, hint: 'Your assumption, not a forecast' },
      { id: 'cost', label: 'Yearly fund cost', unit: '%', value: 1, min: 0, max: 5, step: 0.05, hint: 'The expense ratio' },
      { id: 'inflation', label: 'Inflation', unit: '%', value: 5.5, min: 0, max: 20, step: 0.5, hint: 'Per year' },
    ],
    assumptions: [
      'Returns arrive evenly every year. Real markets do not behave this way, and you can end with less than you put in.',
      'The monthly amount never increases, and tax on gains is not included.',
      'Published fund returns are usually after costs. If you enter one of those, set the fund cost to zero.',
    ],
    guide: 'sip-fees-and-inflation',
    partners: [],
    compute: ({ monthly, years, gross, cost, inflation }) => {
      const before = sipValue(monthly, gross, years);
      const after = sipValue(monthly, gross - cost, years);
      const real = after / (1 + inflation / 100) ** years;
      const invested = monthly * 12 * years;
      return {
        label: 'Worth in today’s money',
        value: short(real),
        sentence: `The statement would show ${short(after)}. After ${years} years of inflation, that buys what ${short(real)} buys now.`,
        bars: [
          bar('Before costs', before),
          bar('After costs', after),
          bar('In today’s money', real),
          bar('Amount you put in', invested),
        ],
        rows: [
          { label: 'Taken by costs', text: rupees(before - after) },
          { label: 'Growth after costs', text: rupees(after - invested) },
        ],
      };
    },
  },
  {
    id: 'term-cover',
    title: 'Term insurance cover calculator',
    question: 'How much cover would your family need?',
    description:
      'Estimate term insurance cover from what your household spends, owes and is saving for, not from a multiple of salary.',
    fields: [
      { id: 'spend', label: 'Household spending', unit: '₹', value: 900000, min: 0, max: 100000000, step: 10000, hint: 'Per year, without you and without EMIs' },
      { id: 'years', label: 'Years to support', unit: 'years', value: 25, min: 1, max: 60, step: 1 },
      { id: 'real', label: 'Return above inflation', unit: '%', value: 2, min: 0, max: 6, step: 0.5, hint: 'Lower is safer' },
      { id: 'loans', label: 'Loans to clear', unit: '₹', value: 4000000, min: 0, max: 500000000, step: 50000 },
      { id: 'goals', label: 'Large goals', unit: '₹', value: 3000000, min: 0, max: 500000000, step: 50000, hint: 'In today’s prices, such as education' },
      { id: 'have', label: 'Savings and cover you have', unit: '₹', value: 2500000, min: 0, max: 1000000000, step: 50000 },
    ],
    assumptions: [
      'Spending rises with inflation, and the payout is invested to earn slightly more than inflation.',
      'Leave out any home you live in: your family would not sell it to buy groceries.',
      'This is an estimate to start from, not a recommendation.',
    ],
    guide: 'how-much-term-insurance',
    partners: ['policybazaar'],
    compute: ({ spend, years, real, loans, goals, have }) => {
      const living = annuityToday(spend, real, years);
      const need = Math.max(0, living + loans + goals - have);
      return {
        label: 'Cover to look for',
        value: need > 0 ? short(need) : 'None',
        sentence:
          need > 0
            ? `That funds ${rupees(spend)} a year for ${years} years, clears the loans and pays for the goals, after counting what you already have.`
            : 'What you already have covers the spending, loans and goals you entered.',
        bars: [bar('Living costs', living), bar('Loans', loans), bar('Goals', goals), bar('Already have', have)],
        rows: [{ label: 'Total need before what you have', text: rupees(living + loans + goals) }],
      };
    },
  },
  {
    id: 'business-runway',
    title: 'Business runway calculator',
    question: 'How many months will the cash last?',
    description:
      'Work out how long a business can keep paying its bills, and how much shorter that gets if customers pay less than planned.',
    fields: [
      { id: 'cash', label: 'Cash in the bank', unit: '₹', value: 4000000, min: 0, max: 10000000000, step: 50000, hint: 'Leave out tax and GST you owe' },
      { id: 'inflow', label: 'Money received', unit: '₹', value: 600000, min: 0, max: 1000000000, step: 10000, hint: 'Per month, actually collected' },
      { id: 'outflow', label: 'Money paid out', unit: '₹', value: 900000, min: 0, max: 1000000000, step: 10000, hint: 'Per month, with EMIs and your salary' },
      { id: 'drop', label: 'Fall in receipts to test', unit: '%', value: 25, min: 0, max: 100, step: 5 },
    ],
    assumptions: [
      'Receipts and payments are the same every month. Annual bills and late customers will make real months lumpier.',
      'No new funding, loan or credit line is counted.',
    ],
    guide: 'profit-cash-and-runway',
    partners: [],
    compute: ({ cash, inflow, outflow, drop }) => {
      const base = runway(cash, inflow, outflow);
      const hit = runway(cash, inflow * (1 - drop / 100), outflow);
      const text = (m: number | null) => (m === null ? 'More than 10 years' : span(m));
      const barOf = (label: string, m: number | null) => ({ label, amount: m ?? 120, text: text(m) });
      return {
        label: 'Runway',
        value: text(base),
        sentence:
          hit === null
            ? `The cash lasts more than ten years even if receipts fall ${drop}%.`
            : `If receipts fall ${drop}%, the cash lasts ${span(hit)}.`,
        bars: [barOf('At today’s receipts', base), barOf(`Receipts down ${drop}%`, hit)],
        rows: [
          {
            label: outflow > inflow ? 'Cash used each month' : 'Cash added each month',
            text: rupees(Math.abs(outflow - inflow)),
          },
        ],
      };
    },
  },
];
