function simpleLinearForecast(last6months){
  // last6months: array of numbers (latest last)
  if(!last6months || last6months.length === 0) return 0;
  // simple average
  const sum = last6months.reduce((s,v) => s + (v||0), 0);
  const avg = sum / last6months.length;
  // project next month as avg (could add trend)
  return Math.round(avg * 100) / 100;
}

function projectProgressInsight(planned, actual){
  // planned and actual in percent
  const diff = actual - planned; // positive means ahead
  let status = 'Healthy';
  if(diff < -20) status = 'Critical';
  else if(diff < -5) status = 'At Risk';
  return { planned, actual, diff, status };
}

module.exports = { simpleLinearForecast, projectProgressInsight };
