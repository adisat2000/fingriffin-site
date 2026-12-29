import test from 'node:test';
import assert from 'node:assert/strict';
import { annuityToday, cardFixed, cardMinimum, emi, payDown, runway, sipValue } from './finance.ts';

const near = (a: number | null, b: number, tol = 1) =>
  assert.ok(a !== null && Math.abs(a - b) <= tol, `${a} is not close to ${b}`);

test('EMI matches the standard formula', () => {
  near(emi(100000, 12, 12), 8884.88, 0.01);
  near(emi(120000, 0, 12), 10000);
});
test('paying exactly the EMI clears the loan on schedule', () => {
  const payment = emi(5000000, 8.5, 240);
  const r = payDown(5000000, 8.5, payment + 0.01);
  assert.equal(r.months, 240);
  near(r.interest, payment * 240 - 5000000, 50);
});
test('a payment below the interest never clears', () => {
  assert.equal(payDown(100000, 48, 3000).months, null);
  assert.equal(cardFixed(100000, 3.5, 4000).months, null);
});
test('SIP value', () => {
  near(sipValue(1000, 0, 1), 12000);
  // one contribution compounding for a full year, two for the shorter periods
  const r = 1.12 ** (1 / 12);
  let v = 0;
  for (let i = 0; i < 24; i++) v = (v + 1000) * r;
  near(sipValue(1000, 12, 2), v, 0.01);
});
test('card minimum: first-year order of magnitude and termination', () => {
  const r = cardMinimum(100000, 3.5, 5);
  assert.ok(r.months > 60 && r.months < 200);
  // geometric series upper bound: 1,00,000 × 4.13% ÷ 5%
  assert.ok(r.cost < 82600);
});
test('annuity and runway', () => {
  near(annuityToday(100, 0, 5), 500);
  near(annuityToday(100, 10, 2), 190.91, 0.01);
  assert.equal(runway(1000, 0, 300), 3);
  assert.equal(runway(1000, 500, 400), null);
});
