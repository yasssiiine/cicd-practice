const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the CI/CD practice app' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/db', async (req, res) => {
  try {
    const r = await pool.query('SELECT NOW()');
    res.json({ db: 'ok', time: r.rows[0].now });
  } catch (e) {
    res.status(500).json({ db: 'error' });
  }
});

module.exports = app;

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Listening on ${port}`));
}
