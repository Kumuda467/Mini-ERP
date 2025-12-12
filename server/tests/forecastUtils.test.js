const { simpleLinearForecast, projectProgressInsight } = require('../utils/forecastUtils');

test('forecast average', ()=>{
  const arr = [100,200,300,400,500,600];
  expect(simpleLinearForecast(arr)).toBe(350);
});

test('project progress insight', ()=>{
  const res1 = projectProgressInsight(50, 50);
  expect(res1.status).toBe('Healthy');
  const res2 = projectProgressInsight(50, 20);
  expect(res2.status).toBe('Critical');
});
