import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createPhysicsMcpServer } from "@/lib/mcp/server";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";

// The public MCP server: read-only access to the site's articles for a
// teacher's own assistant (Streamable HTTP, no sign-in, no sessions). Each
// POST is one JSON-RPC exchange answered as JSON. See /connect for how to add it.

export const dynamic = "force-dynamic";

/** Per IP. Hosted assistants share addresses, so this is well above one person's use. */
const MAX_PER_MINUTE = 300;

// Any origin may call it: there is nothing here that a browser session could
// unlock (no cookies are read, every answer is public content).
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Authorization, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Max-Age": "86400",
} as const;

function rpcError(status: number, code: number, message: string, extra: HeadersInit = {}): Response {
  return Response.json(
    { jsonrpc: "2.0", error: { code, message }, id: null },
    { status, headers: { ...CORS, ...extra } },
  );
}

/**
 * The request with an Accept header the SDK takes. It answers 406 unless both
 * JSON and an event stream are named, and some clients send only one of them,
 * a wildcard or nothing. Every answer here is JSON, so none of them is refused.
 */
function acceptingJson(req: Request): Request {
  const headers = new Headers(req.headers);
  headers.set("Accept", "application/json, text/event-stream");
  return new Request(req, { headers });
}

export async function POST(req: Request): Promise<Response> {
  let allowed = true;
  let retryAfter = 60;
  try {
    const limit = await enforceIpRateLimit({
      routeKey: "mcp",
      max: MAX_PER_MINUTE,
      windowMs: 60 * 1000,
      ip: getClientIp(req.headers),
    });
    allowed = limit.ok;
    retryAfter = limit.retryAfterSeconds;
  } catch (err) {
    // No pepper to hash the address with: serve without the limit, as the
    // limiter itself does when the database is unreachable.
    console.error("[mcp] rate limit unavailable:", err);
  }
  if (!allowed) {
    return rpcError(429, -32000, "Too many requests. Try again in a minute.", {
      "Retry-After": String(retryAfter),
    });
  }

  const server = createPhysicsMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    // No session ids: every request stands alone.
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  try {
    await server.connect(transport);
    const res = await transport.handleRequest(acceptingJson(req));
    for (const [name, value] of Object.entries(CORS)) res.headers.set(name, value);
    return res;
  } catch (err) {
    console.error("[mcp] request failed:", err);
    return rpcError(500, -32603, "Internal error");
  } finally {
    void server.close().catch(() => {});
  }
}

// No server-to-client stream and no sessions to end.
function notAllowed(): Response {
  return rpcError(405, -32000, "Method not allowed. Send JSON-RPC requests with POST.", {
    Allow: "POST, OPTIONS",
  });
}

export const GET = notAllowed;
export const DELETE = notAllowed;

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS });
}
