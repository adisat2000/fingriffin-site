// Pure maths behind the calculators and the worked examples in the guides.
// `npm test` checks these against hand-verifiable cases.

export const emi = (principal: number, annualPct: number, months: number) => {
  const r = annualPct / 1200;
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
};

/** Pay a loan down month by month. `months` is null when the payment never clears it. */
export const payDown = (principal: number, annualPct: number, payment: number) => {
  const r = annualPct / 1200;
  let balance = principal;
  let interest = 0;
  let months = 0;
  while (balance > 0.005) {
    const charge = balance * r;
    if (payment <= charge || months >= 1200) return { months: null, interest: null };
    interest += charge;
    balance = balance + charge - payment;
    months++;
  }
  return { months, interest };
};

/** Future value of a monthly investment made at the start of each month. */
export const sipValue = (monthly: number, annualPct: number, years: number) => {
  const r = (1 + annualPct / 100) ** (1 / 12) - 1;
  const n = years * 12;
  return Math.abs(r) < 1e-12 ? monthly * n : monthly * (((1 + r) ** n - 1) / r) * (1 + r);
};

const GST = 0.18; // GST on credit card interest

/** Paying only the minimum: a share of the balance, plus that month's interest and GST. */
export const cardMinimum = (balance: number, monthlyPct: number, minPct: number, floor = 200) => {
  let b = balance;
  let cost = 0;
  let months = 0;
  while (b > 0.5 && months < 1200) {
    const charge = b * (monthlyPct / 100) * (1 + GST);
    cost += charge;
    b -= Math.min(b, Math.max(b * (minPct / 100), floor));
    months++;
  }
  return { months, cost };
};

export const cardFixed = (balance: number, monthlyPct: number, payment: number) =>
  payDown(balance, monthlyPct * (1 + GST) * 12, payment);

/** Lump sum that funds a yearly amount, paid at the start of each year, at a real return. */
export const annuityToday = (yearly: number, realPct: number, years: number) => {
  const r = realPct / 100;
  return r === 0 ? yearly * years : yearly * ((1 - (1 + r) ** -years) / r) * (1 + r);
};

/** Whole months the cash lasts. null means it does not run out within ten years. */
export const runway = (cash: number, inflow: number, outflow: number, growthPct = 0) => {
  let c = cash;
  for (let m = 0; m < 120; m++) {
    c += inflow * (1 + growthPct / 100) ** m - outflow;
    if (c < 0) return m;
  }
  return null;
};
