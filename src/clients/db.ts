import { Pool } from 'pg';
import { config } from '../config.js';
import { logger } from '../utils/logger.js';

export const pool = new Pool({
  connectionString: config.DATABASE_URL,
  max: 10,
});

pool.on('error', (err) => {
  logger.error('Unexpected PostgreSQL pool error:', err);
});
