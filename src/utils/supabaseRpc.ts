import { supabase } from '../clients/supabase.js';
import { logger } from './logger.js';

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
  const { data, error } = await supabase.rpc(fnName as never, params as never);

  if (error) {
    logger.error(`Supabase RPC "${fnName}" failed`, {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    throw new SupabaseRpcError(fnName, error.message, error.code, error.details);
  }

  return data as TResult;
}
