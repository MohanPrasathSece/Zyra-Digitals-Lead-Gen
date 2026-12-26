export type BlogBlock =
  | { t: "p"; c: string }
  | { t: "h2"; c: string }
  | { t: "h3"; c: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "note"; c: string }
  | { t: "cta"; c: string; label: string; to: string };

export interface BlogPost {
  slug: string;
  /** H1 and on-page title. */
  h1: string;
  /** SEO <title> (brand is appended automatically by <SEO> when missing). */
  seoTitle: string;
  description: string;
  keywords: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  intent: string;
  category: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  imageAlt: string;
  blocks: BlogBlock[];
}
