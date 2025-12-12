const { getDb } = require('../config/db');
const { simpleLinearForecast, projectProgressInsight } = require('../utils/forecastUtils');

async function cashflowForecast(req, res){
  const db = getDb();
  const rows = await db('payments').select(db.raw("date_trunc('month', paid_at) as month, sum(amount) as total")).whereNotNull('paid_at').groupBy('month').orderBy('month','desc').limit(6);
  const months = rows.map(r => Number(r.total));
  const forecast = simpleLinearForecast(months);
  res.json({ last6: months, forecast });
}

async function projectProgress(req, res){
  const db = getDb();
  const projectId = Number(req.params.projectId);
  const project = await db('projects').where({ id: projectId }).first();
  if(!project) return res.status(404).json({ error: 'Project not found' });
  // planned progress is derived from timeline (naive): based on elapsed time
  const now = new Date();
  let planned = project.progress; // fallback to stored
  if(project.start_date && project.end_date){
    const start = new Date(project.start_date);
    const end = new Date(project.end_date);
    const total = end - start;
    const elapsed = Math.max(0, Math.min(total, now - start));
    planned = Math.round((elapsed / total) * 100);
  }
  const insight = projectProgressInsight(planned, project.progress);
  res.json(insight);
}

module.exports = { cashflowForecast, projectProgress };
