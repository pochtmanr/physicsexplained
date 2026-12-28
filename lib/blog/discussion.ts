import { blogPath } from "./paths";

export const COMMENT_LIMIT = 1500;
export const COMMENT_PAGE = 20;
export interface Discussion {
  signedIn: boolean;
  pending: boolean;
  comments: { alias: string; createdAt: string; body: string }[];
  more: boolean;
}

export function discussionLogin(slug: string, locale: string) {
  const prefix = locale === "he" ? "/he" : "";
  return `${prefix}/sign-in?next=${encodeURIComponent(prefix + blogPath.post(slug) + "#comments")}`;
}
