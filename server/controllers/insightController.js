const { getDb } = require('../config/db');
const { computeRisk } = require('../utils/insightUtils');

async function calculateRisk(req, res){
  const db = getDb();
  const projectId = Number(req.params.projectId);
  const project = await db('projects').where({ id: projectId }).first();
  if(!project) return res.status(404).json({ error: 'Project not found' });

  const delayedInvoices = await db('invoices').where({ project_id: projectId }).andWhere('due_date', '<', new Date()).andWhereNot('status','paid');
  const result = computeRisk(project, delayedInvoices);

  await db('risk_logs').insert({ project_id: projectId, risk_score: result.risk_score, risk_level: result.risk_level, notes: JSON.stringify(result) });

  res.json({ project_id: projectId, risk_score: result.risk_score, risk_level: result.risk_level });
}

module.exports = { calculateRisk };
