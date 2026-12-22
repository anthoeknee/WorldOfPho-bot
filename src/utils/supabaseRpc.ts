import { pool } from '../clients/db.js';
import { logger } from './logger.js';

const IDENTIFIER_REGEX = /^[a-z_][a-z0-9_]*$/;

export class SupabaseRpcError extends Error {
  public readonly fnName: string;
  public readonly code?: string;
  public readonly details?: string;

  constructor(fnName: string, message: string, code?: string, details?: string) {
    super(`RPC "${fnName}" failed: ${message}`);
    this.name = 'SupabaseRpcError';
    this.fnName = fnName;
    this.code = code;
    this.details = details;
  }
}

export async function callRpc<TResult = unknown>(
  fnName: string,
  params?: Record<string, unknown>,
): Promise<TResult> {
  if (!IDENTIFIER_REGEX.test(fnName)) {
    throw new SupabaseRpcError(fnName, `Invalid RPC function name: "${fnName}"`);
  }

  const entries = Object.entries(params ?? {});
  for (const [key] of entries) {
    if (!IDENTIFIER_REGEX.test(key)) {
      throw new SupabaseRpcError(fnName, `Invalid RPC parameter name: "${key}"`);
    }
  }

  const argsSql = entries.map(([key], idx) => `${key} := $${idx + 1}`).join(', ');
  const values = entries.map(([, val]) => val);
  const queryText = `SELECT public.${fnName}(${argsSql}) AS result`;

  try {
    const res = await pool.query<{ result: TResult }>(queryText, values);
    return (res.rows[0]?.result ?? null) as TResult;
  } catch (err) {
    const pgErr = err as { code?: string; message?: string; detail?: string; hint?: string };
    const message = pgErr?.message ?? String(err);
    logger.error(`PostgreSQL RPC "${fnName}" failed`, {
      code: pgErr?.code,
      message,
      details: pgErr?.detail,
      hint: pgErr?.hint,
    });
    throw new SupabaseRpcError(fnName, message, pgErr?.code, pgErr?.detail);
  }
}
