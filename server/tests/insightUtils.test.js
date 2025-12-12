const { computeRisk, determineRiskLevel } = require('../utils/insightUtils');

test('determineRiskLevel thresholds', () => {
  expect(determineRiskLevel(10)).toBe('Low');
  expect(determineRiskLevel(30)).toBe('Medium');
  expect(determineRiskLevel(50)).toBe('High');
  expect(determineRiskLevel(90)).toBe('Critical');
});

test('computeRisk basic', () => {
  const project = { budget: 100000, spent: 90000, progress: 40 };
  const delayedInvoices = [{}, {}]; // 2 delayed
  const r = computeRisk(project, delayedInvoices);
  expect(r.risk_score).toBeGreaterThan(0);
  expect(['Low','Medium','High','Critical']).toContain(r.risk_level);
});
