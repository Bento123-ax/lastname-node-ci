const http = require('http');
const { Pool } = require('pg');

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL
    })
  : null;

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');

  try {
    if (pool) {
      await pool.query('SELECT 1');
    }

    res.statusCode = 200;
    res.end(JSON.stringify({
      message: 'Practical work 9',
      application: 'Node.js Docker',
      database: pool ? 'PostgreSQL connected' : 'Not configured',
      status: 'OK'
    }));
  } catch (error) {
    res.statusCode = 500;
    res.end(JSON.stringify({
      status: 'ERROR',
      database: 'Connection failed'
    }));
  }
});

server.listen(PORT, '0.0.0.0', async () => {
  console.log(`Server running on port ${PORT}`);

  if (pool) {
    try {
      await pool.query('SELECT 1');
      console.log('PostgreSQL connected successfully');
    } catch (error) {
      console.error('Database connection error:', error.message);
    }
  }
});
