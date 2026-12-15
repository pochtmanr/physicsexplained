/** The parts of the clipboard this uses; a parameter so tests can stand in. */
export interface CopyClipboard {
  writeText: (text: string) => Promise<void>;
  write?: (items: ClipboardItem[]) => Promise<void>;
}

/**
 * Copy text that is still being fetched. Safari only allows a clipboard
 * write started inside the click itself, so where `ClipboardItem` takes a
 * promise the write starts at once and the text arrives later; elsewhere the
 * text is awaited first.
 */
export async function copyLater(
  text: Promise<string>,
  clipboard: CopyClipboard | undefined = globalThis.navigator?.clipboard,
  Item: typeof ClipboardItem | undefined = globalThis.ClipboardItem,
): Promise<boolean> {
  if (!clipboard) return false;
  try {
    if (clipboard.write && Item) {
      try {
        const blob = text.then((t) => new Blob([t], { type: "text/plain" }));
        await clipboard.write([new Item({ "text/plain": blob })]);
        return true;
      } catch {
        // Not allowed this way (older Firefox): the plain write may still work.
      }
    }
    await clipboard.writeText(await text);
    return true;
  } catch {
    return false;
  }
}
