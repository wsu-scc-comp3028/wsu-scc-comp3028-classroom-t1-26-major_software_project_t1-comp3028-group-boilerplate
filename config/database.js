import postgres from 'postgres';

const connectionString =
  process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/careerlaunch';

const sql = postgres(connectionString, {
  ssl: false
});

export default sql;
