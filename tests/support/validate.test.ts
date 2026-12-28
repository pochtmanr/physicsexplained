import { describe, expect, it } from "vitest";
import { formatTicketNumber, isHoneypotFilled, validateSupportRequest } from "@/lib/support/validate";

const base = { category: "billing", email: "ada@example.com", message: "I was charged twice this month.", source: "web" };

describe("validateSupportRequest", () => {
  it("accepts a minimal request and trims it", () => {
    const res = validateSupportRequest({ ...base, email: "  ada@example.com ", message: `  ${base.message}  `, name: " Ada " });
    expect(res).toEqual({
      ok: true,
      ticket: {
        category: "billing",
        email: "ada@example.com",
        name: "Ada",
        message: base.message,
        locale: null,
        source: "web",
        pageUrl: null,
        appVersion: null,
        osVersion: null,
        device: null,
        clientRequestId: null,
      },
    });
  });

  it("keeps the technical details, cut to the table's limits", () => {
    const res = validateSupportRequest({
      ...base,
      source: "ios",
      locale: "he",
      page_url: `https://physics.it.com/${"a".repeat(600)}`,
      app_version: "1.2 (45)",
      os_version: "iOS 26.2",
      device: "d".repeat(120),
      client_request_id: "3F2504E0-4F89-41D3-9A0C-0305E82C3301",
    });
    if (!res.ok) throw new Error("expected a valid request");
    expect(res.ticket.locale).toBe("he");
    expect(res.ticket.pageUrl).toHaveLength(500);
    expect(res.ticket.appVersion).toBe("1.2 (45)");
    expect(res.ticket.osVersion).toBe("iOS 26.2");
    expect(res.ticket.device).toHaveLength(80);
    expect(res.ticket.clientRequestId).toBe("3f2504e0-4f89-41d3-9a0c-0305e82c3301");
  });

  it("drops a locale or a detail it cannot use, without failing the request", () => {
    const res = validateSupportRequest({ ...base, locale: "not a locale", device: 42, app_version: null });
    if (!res.ok) throw new Error("expected a valid request");
    expect(res.ticket.locale).toBeNull();
    expect(res.ticket.device).toBeNull();
    expect(res.ticket.appVersion).toBeNull();
  });

  it("uses the account email when the field is empty, and the typed one when it is not", () => {
    const fromAccount = validateSupportRequest({ ...base, email: "" }, "account@example.com");
    expect(fromAccount.ok && fromAccount.ticket.email).toBe("account@example.com");
    const missing = validateSupportRequest({ ...base, email: undefined }, "account@example.com");
    expect(missing.ok && missing.ticket.email).toBe("account@example.com");
    const typed = validateSupportRequest(base, "account@example.com");
    expect(typed.ok && typed.ticket.email).toBe("ada@example.com");
  });

  it("requires an email from a caller with no account", () => {
    expect(validateSupportRequest({ ...base, email: "" }).ok).toBe(false);
    expect(validateSupportRequest({ ...base, email: "" }, null).ok).toBe(false);
  });

  it.each([
    ["an unknown category", { category: "sales" }],
    ["a missing category", { category: undefined }],
    ["an unknown source", { source: "android" }],
    ["a missing source", { source: undefined }],
    ["a short message", { message: "  too short " }],
    ["a long message", { message: "x".repeat(5001) }],
    ["a message that is not text", { message: 12345678901 }],
    ["a bad email", { email: "ada@example" }],
    ["an email that is too long", { email: `${"a".repeat(320)}@example.com` }],
    ["a name that is too long", { name: "n".repeat(201) }],
    ["a name that is not text", { name: { first: "Ada" } }],
    ["a request id that is not a uuid", { client_request_id: "12345" }],
  ])("rejects %s", (_what, change) => {
    expect(validateSupportRequest({ ...base, ...change }).ok).toBe(false);
  });

  it("rejects a body that is not an object", () => {
    for (const body of [null, undefined, "text", 5, [base]]) expect(validateSupportRequest(body).ok).toBe(false);
  });

  it("accepts a message of exactly 10 and of exactly 5000 characters", () => {
    expect(validateSupportRequest({ ...base, message: "0123456789" }).ok).toBe(true);
    expect(validateSupportRequest({ ...base, message: "x".repeat(5000) }).ok).toBe(true);
  });
});

describe("isHoneypotFilled", () => {
  it("is true only when the hidden field holds text", () => {
    expect(isHoneypotFilled({ website: "https://spam.test" })).toBe(true);
    expect(isHoneypotFilled({ website: "   " })).toBe(false);
    expect(isHoneypotFilled({ website: "" })).toBe(false);
    expect(isHoneypotFilled({})).toBe(false);
    expect(isHoneypotFilled(null)).toBe(false);
  });
});

describe("formatTicketNumber", () => {
  it("pads the number to six digits", () => {
    expect(formatTicketNumber(123)).toBe("PX-000123");
    expect(formatTicketNumber("7")).toBe("PX-000007");
    expect(formatTicketNumber(1234567)).toBe("PX-1234567");
  });

  it("keeps a page address only when it is an http(s) URL", () => {
    const base = { category: "other", email: "ada@example.com", message: "Ten characters at least.", source: "web" };
    for (const page_url of ["javascript:alert(1)", "data:text/html,x", "not a url"]) {
      const res = validateSupportRequest({ ...base, page_url }, null);
      expect(res.ok && res.ticket.pageUrl).toBe(null);
    }
    const ok = validateSupportRequest({ ...base, page_url: "https://physics.it.com/he/support" }, null);
    expect(ok.ok && ok.ticket.pageUrl).toBe("https://physics.it.com/he/support");
  });
});
