import { SITE } from "@/lib/site";
import type { BlogBlock, BlogPost } from "@/lib/blogTypes";
import { blog1WebsiteDesignCostCoimbatore } from "@/lib/blogs/blog1WebsiteDesignCostCoimbatore";
import { blog2LocalSeoCoimbatore } from "@/lib/blogs/blog2LocalSeoCoimbatore";
import { blog3SeoVsAeoVsGeo } from "@/lib/blogs/blog3SeoVsAeoVsGeo";
import { blog4DentalClinicSeo } from "@/lib/blogs/blog4DentalClinicSeo";
import { blog5SolarCompanyLeads } from "@/lib/blogs/blog5SolarCompanyLeads";
import { blog6InteriorDesignersSeo } from "@/lib/blogs/blog6InteriorDesignersSeo";
import { blog7RealEstateSeo } from "@/lib/blogs/blog7RealEstateSeo";
import { blog8GrowOrganicTraffic } from "@/lib/blogs/blog8GrowOrganicTraffic";
import { blog9GoogleMapsCoimbatore } from "@/lib/blogs/blog9GoogleMapsCoimbatore";
import { blog10GenerateWebsiteLeads } from "@/lib/blogs/blog10GenerateWebsiteLeads";

/**
 * Blog content model.
 *
 * Each article lives in its own module under `src/lib/blogs/` and stores structured
 * content blocks so every post renders accessible, crawlable semantic HTML.
 *
 * Inline formatting supported inside text blocks:
 *   [link text](/internal-path)  or  [link text](https://external-url)
 *   **bold text**
 */

export type { BlogBlock, BlogPost };

export const BLOG_POSTS: BlogPost[] = [
  blog1WebsiteDesignCostCoimbatore,
  blog2LocalSeoCoimbatore,
  blog3SeoVsAeoVsGeo,
  blog4DentalClinicSeo,
  blog5SolarCompanyLeads,
  blog6InteriorDesignersSeo,
  blog7RealEstateSeo,
  blog8GrowOrganicTraffic,
  blog9GoogleMapsCoimbatore,
  blog10GenerateWebsiteLeads,
];

export const getPost = (slug?: string) => BLOG_POSTS.find((p) => p.slug === slug);

/** Word count computed directly from rendered block copy. */
export const wordCount = (post: BlogPost) =>
  post.blocks
    .map((b) => {
      if ("c" in b) return b.c;
      if ("items" in b) return b.items.join(" ");
      if ("rows" in b) return `${b.head.join(" ")} ${b.rows.flat().join(" ")}`;
      return "";
    })
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;

/** Rough reading time, computed from the actual text so it is never invented. */
export const readingTime = (post: BlogPost) => Math.max(1, Math.round(wordCount(post) / 200));

/** Excerpt derived from the first paragraph. */
export const excerptOf = (post: BlogPost) => {
  const first = post.blocks.find((b) => b.t === "p");
  const text = first && "c" in first ? first.c : post.description;
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export const SITE_ORIGIN = SITE.url;
