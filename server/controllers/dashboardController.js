const { getDb } = require('../config/db');

async function dashboard(req, res) {
  const db = getDb();
  const projectsCount = await db('projects').count('id as count').first();
  const invoicesCount = await db('invoices').count('id as count').first();
  const expenses = await db('payments').sum('amount as total').first();

  // cash flow last 6 months simple
  const cashflow = await db('payments').select(db.raw("date_trunc('month', paid_at) as month, sum(amount) as total")).whereNotNull('paid_at').groupBy('month').orderBy('month', 'desc').limit(6);

  res.json({ kpis: { projects: projectsCount.count, invoices: invoicesCount.count, expenses: expenses.total || 0 }, cashflow, alerts: { delayedPayments: [], projectRisks: [] } });
}

module.exports = { dashboard };
