// Proof to OpenAI that we control this domain, asked for when the connector
// is submitted to the ChatGPT directory: the token from the submission form,
// as plain text and nothing else. Set OPENAI_APPS_CHALLENGE on the server;
// without it the address does not exist.

export const dynamic = "force-dynamic";

export function GET(): Response {
  const token = process.env.OPENAI_APPS_CHALLENGE?.trim();
  if (!token) return new Response("Not found", { status: 404 });
  return new Response(token, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
