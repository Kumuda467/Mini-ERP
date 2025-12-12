# Examples & Snippets

## SQL Schema (projects table)

```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  budget DECIMAL(15,2) DEFAULT 0,
  spent DECIMAL(15,2) DEFAULT 0,
  progress INTEGER DEFAULT 0,
  start_date DATE,
  end_date DATE
);
```

## Backend Risk Calculation (Node.js)

```js
// extract from server/utils/insightUtils.js
const { computeRisk } = require('./utils/insightUtils');

const project = { budget: 100000, spent: 90000, progress: 60 };
const delayedInvoices = [{}, {}];
const { risk_score, risk_level } = computeRisk(project, delayedInvoices);
console.log(risk_score, risk_level);
```

## React frontend API fetching example (Axios)

```js
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

export async function fetchDashboard(token){
  const res = await api.get('/dashboard', { headers: { Authorization: `Bearer ${token}` } });
  return res.data;
}
```
