import "server-only";

/**
 * JSON for inside a <script> element. JSON.stringify leaves "<" as it is, so a
 * string holding "</script>" would end the element early and whatever followed
 * would run as HTML. "\u003c" is the same character to a JSON parser.
 */
export function scriptSafeJson(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: scriptSafeJson(data) }}
    />
  );
}
