export interface HeaderRule {
  source: string;
  headers: { key: string; value: string }[];
}

export const MCP_SERVER_URL: string;
export const EMBED_SOURCES: string[];
export const NON_EMBED_SOURCE: string;
export function sandboxHash(serverUrl: string): string;
export function parseExtraAncestors(value: string | undefined): string[];
export function embedFrameAncestors(extra?: string[]): string[];
export function siteHeaderRules(env?: Record<string, string | undefined>): HeaderRule[];
