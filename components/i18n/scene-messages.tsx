import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

/**
 * Sends every message namespace, `scenes` included, to the client components
 * below. The locale layout sends only the small namespaces (`scenes` is about
 * 350 KB), so routes that render figures wrap their pages in this.
 */
export async function SceneMessages({ children }: { children: React.ReactNode }) {
  const messages = await getMessages();
  return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>;
}
