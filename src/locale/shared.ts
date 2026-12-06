export interface LocalizedMessage { key: string; params?: Record<string, string | number> }
export interface Failure { error: string; messages?: LocalizedMessage[]; diagnostic?: string }
export interface LocalizedProps { t(key: string, params?: LocalizedMessage['params']): string }

export function message(key: string, params?: LocalizedMessage['params']): LocalizedMessage {
  return params === undefined ? { key } : { key, params };
}
