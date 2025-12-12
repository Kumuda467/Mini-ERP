function determineRiskLevel(score){
  if(score > 75) return 'Critical';
  if(score > 40) return 'High';
  if(score > 20) return 'Medium';
  return 'Low';
}

function computeRisk(project, delayedInvoices){
  const invoiceDelayScore = Math.min(30, delayedInvoices.length * 10);
  const budgetOverrunPercent = (project.spent / (project.budget || 1)) * 100;
  const budgetScore = Math.max(0, Math.min(40, Math.round((budgetOverrunPercent - project.progress))));
  const progressMismatch = Math.max(0, project.progress - (project.spent / (project.budget || 1) * 100));
  const progressScore = Math.min(30, Math.round(Math.abs(progressMismatch) / 2));
  const risk_score = Math.min(100, invoiceDelayScore + budgetScore + progressScore);
  const risk_level = determineRiskLevel(risk_score);
  return { risk_score, risk_level, invoiceDelayScore, budgetScore, progressScore };
}

module.exports = { computeRisk, determineRiskLevel };
