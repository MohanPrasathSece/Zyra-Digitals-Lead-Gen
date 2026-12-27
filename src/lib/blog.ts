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
import { blog11WebsiteDesignCoimbatore } from "@/lib/blogs/blog11WebsiteDesignCoimbatore";
import { blog12SeoServicesCoimbatore } from "@/lib/blogs/blog12SeoServicesCoimbatore";
import { blog13BrandingAgencyCoimbatore } from "@/lib/blogs/blog13BrandingAgencyCoimbatore";
import { blog14LogoDesignCoimbatore } from "@/lib/blogs/blog14LogoDesignCoimbatore";
import { blog15UiUxDesignCoimbatore } from "@/lib/blogs/blog15UiUxDesignCoimbatore";
import { blog16EcommerceCoimbatore } from "@/lib/blogs/blog16EcommerceCoimbatore";
import { blog17LandingPageCoimbatore } from "@/lib/blogs/blog17LandingPageCoimbatore";
import { blog18WebsiteRedesignCoimbatore } from "@/lib/blogs/blog18WebsiteRedesignCoimbatore";
import { blog19WordpressCoimbatore } from "@/lib/blogs/blog19WordpressCoimbatore";
import { blog20MvpDevelopmentCoimbatore } from "@/lib/blogs/blog20MvpDevelopmentCoimbatore";
import { blog21SpeedOptimisationCoimbatore } from "@/lib/blogs/blog21SpeedOptimisationCoimbatore";
import { blog22WebsiteMaintenanceCoimbatore } from "@/lib/blogs/blog22WebsiteMaintenanceCoimbatore";
import { blog23SeoContentWritingCoimbatore } from "@/lib/blogs/blog23SeoContentWritingCoimbatore";
import { blog24CreateWebsiteFreeAi } from "@/lib/blogs/blog24CreateWebsiteFreeAi";
import { blog25CreateWebsiteWithoutCoding } from "@/lib/blogs/blog25CreateWebsiteWithoutCoding";
import { blog26PortfolioWebsiteFree } from "@/lib/blogs/blog26PortfolioWebsiteFree";
import { blog27OnlineStoreIndia } from "@/lib/blogs/blog27OnlineStoreIndia";
import { blog28BuyDomainNameIndia } from "@/lib/blogs/blog28BuyDomainNameIndia";
import { blog29BusinessEmailDomain } from "@/lib/blogs/blog29BusinessEmailDomain";
import { blog30WordpressWebsiteScratch } from "@/lib/blogs/blog30WordpressWebsiteScratch";
import { blog31MobileFriendlyWebsite } from "@/lib/blogs/blog31MobileFriendlyWebsite";
import { blog32BestWebHostingIndia } from "@/lib/blogs/blog32BestWebHostingIndia";
import { blog33ConnectDomainWebsite } from "@/lib/blogs/blog33ConnectDomainWebsite";
import { blog34SmallBusinessWebsiteIndia } from "@/lib/blogs/blog34SmallBusinessWebsiteIndia";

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
  blog28BuyDomainNameIndia,
  blog34SmallBusinessWebsiteIndia,
  blog9GoogleMapsCoimbatore,
  blog24CreateWebsiteFreeAi,
  blog27OnlineStoreIndia,
  blog25CreateWebsiteWithoutCoding,
  blog10GenerateWebsiteLeads,
  blog30WordpressWebsiteScratch,
  blog11WebsiteDesignCoimbatore,
  blog12SeoServicesCoimbatore,
  blog29BusinessEmailDomain,
  blog32BestWebHostingIndia,
  blog2LocalSeoCoimbatore,
  blog8GrowOrganicTraffic,
  blog26PortfolioWebsiteFree,
  blog31MobileFriendlyWebsite,
  blog33ConnectDomainWebsite,
  blog17LandingPageCoimbatore,
  blog18WebsiteRedesignCoimbatore,
  blog15UiUxDesignCoimbatore,
  blog21SpeedOptimisationCoimbatore,
  blog16EcommerceCoimbatore,
  blog19WordpressCoimbatore,
  blog3SeoVsAeoVsGeo,
  blog23SeoContentWritingCoimbatore,
  blog13BrandingAgencyCoimbatore,
  blog14LogoDesignCoimbatore,
  blog22WebsiteMaintenanceCoimbatore,
  blog20MvpDevelopmentCoimbatore,
  blog4DentalClinicSeo,
  blog6InteriorDesignersSeo,
  blog7RealEstateSeo,
  blog5SolarCompanyLeads,
];

export const getPost = (slug?: string) => BLOG_POSTS.find((p) => p.slug === slug);

export type TopicGroup =
  | "Web Design & UX"
  | "SEO & Local Search"
  | "Branding & Growth"
  | "Industry Guides";

const TOPIC_MAP: { group: TopicGroup; categories: string[] }[] = [
  {
    group: "Web Design & UX",
    categories: [
      "Website Design & Development",
      "Web Design",
      "UI/UX Design",
      "E-Commerce",
      "WordPress",
      "Product Engineering",
      "Website Care",
    ],
  },
  {
    group: "SEO & Local Search",
    categories: ["SEO", "Local SEO", "AI Search", "Performance & SEO"],
  },
  {
    group: "Branding & Growth",
    categories: ["Branding", "Conversion & Web Design", "Content & SEO"],
  },
  {
    group: "Industry Guides",
    categories: ["Healthcare SEO", "Lead Generation", "Industry SEO"],
  },
];

export const getPostTopicGroup = (rawCategory: string): TopicGroup =>
  TOPIC_MAP.find((item) => item.categories.includes(rawCategory))?.group ?? "Branding & Growth";

/** Deterministic URL anchor id for section H2 headings. */
export const toHeadingId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Extracts H2 jump links for desktop/mobile Table of Contents. */
export const extractPostToc = (post: BlogPost): { id: string; text: string }[] => {
  const seen = new Map<string, number>();
  return post.blocks
    .filter((b): b is { t: "h2"; c: string } => b.t === "h2")
    .map((b) => {
      const base = toHeadingId(b.c) || "section";
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      return { id: count === 1 ? base : `${base}-${count}`, text: b.c };
    });
};

/** Extracts question/answer pairs from the FAQ section for FAQPage schema. */
export const extractPostFaqs = (post: BlogPost): { q: string; a: string }[] => {
  const faqStartIndex = post.blocks.findIndex(
    (b) => b.t === "h2" && /frequently asked questions|\bfaq\b/i.test(b.c)
  );
  if (faqStartIndex === -1) return [];

  const faqs: { q: string; a: string }[] = [];
  for (let i = faqStartIndex + 1; i < post.blocks.length; i++) {
    const block = post.blocks[i];
    if (block.t === "h2" || block.t === "cta") break;
    if (block.t === "h3") {
      const answers: string[] = [];
      for (let j = i + 1; j < post.blocks.length; j++) {
        const next = post.blocks[j];
        if (next.t === "h2" || next.t === "h3" || next.t === "cta") break;
        if (next.t === "p") {
          answers.push(next.c.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, ""));
        }
      }
      if (answers.length > 0) {
        faqs.push({ q: block.c, a: answers.join(" ") });
      }
    }
  }
  return faqs;
};

/** Picks related articles by topic group, category overlap, and keyword similarity. */
export const getRelatedPosts = (current: BlogPost, count = 4): BlogPost[] => {
  const currentGroup = getPostTopicGroup(current.category);
  const currentWords = new Set(
    [current.primaryKeyword, ...current.supportingKeywords]
      .join(" ")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3 && w !== "coimbatore")
  );

  return BLOG_POSTS.filter((p) => p.slug !== current.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === current.category) score += 5;
      if (getPostTopicGroup(candidate.category) === currentGroup) score += 3;
      const candWords = [candidate.primaryKeyword, ...candidate.supportingKeywords]
        .join(" ")
        .toLowerCase()
        .split(/[^a-z0-9]+/);
      for (const w of candWords) {
        if (currentWords.has(w)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((entry) => entry.candidate);
};

/** Maps every service page slug to its closest matching problem-solving blog guide. */
const SERVICE_TO_BLOG_SLUG: Record<string, string> = {
  "web-design": "website-design-company-coimbatore-guide",
  seo: "seo-services-coimbatore-business-guide",
  branding: "branding-agency-coimbatore-guide",
  "logo-design": "logo-design-coimbatore-business-guide",
  "ecommerce-website-design": "ecommerce-website-design-coimbatore-guide",
  "website-redesign": "website-redesign-company-coimbatore-guide",
  "landing-page-design": "landing-page-design-coimbatore-guide",
  "website-maintenance": "website-maintenance-services-coimbatore-guide",
  "local-seo": "local-seo-coimbatore-2026",
  "google-business-profile-optimisation": "rank-business-google-maps-coimbatore",
  "ui-ux-design": "ui-ux-design-company-coimbatore-guide",
  "mvp-development": "mvp-development-company-coimbatore-guide",
  "website-speed-optimisation": "website-speed-optimisation-coimbatore-guide",
  "wordpress-website-design": "wordpress-website-design-coimbatore-guide",
  "seo-content-writing": "seo-content-writing-coimbatore-guide",
};

export const getBlogForService = (serviceSlug: string): BlogPost | undefined => {
  const target = SERVICE_TO_BLOG_SLUG[serviceSlug];
  return target ? getPost(target) : undefined;
};

/** Returns relevant services, industries & case-study links tailored to each article. */
export const getContextualLinksForPost = (post: BlogPost): { label: string; to: string; primary?: boolean }[] => {
  switch (post.category) {
    case "Branding":
      return [
        { label: "Branding & Logo Design", to: "/branding" },
        { label: "Logo Design", to: "/logo-design" },
        { label: "UI/UX Design", to: "/ui-ux-design" },
        { label: "Website Redesign", to: "/website-redesign" },
        { label: "Career Upgrade Case Study", to: "/our-work/career-upgrade-dental-nursing-school" },
        { label: "View Our Work", to: "/our-work", primary: true },
      ];
    case "E-Commerce":
      return [
        { label: "Ecommerce Website Design", to: "/ecommerce-website-design" },
        { label: "Website Speed Optimisation", to: "/website-speed-optimisation" },
        { label: "Boutiques & Fashion Stores", to: "/industries/boutiques" },
        { label: "Xivi Jewellery Case Study", to: "/our-work/xivi" },
        { label: "Achyutam Organics Case Study", to: "/our-work/achyutam-organics" },
        { label: "View All Work", to: "/our-work", primary: true },
      ];
    case "Product Engineering":
      return [
        { label: "MVP Development", to: "/mvp-development" },
        { label: "UI/UX Design", to: "/ui-ux-design" },
        { label: "Landing Page Design", to: "/landing-page-design" },
        { label: "Employee Management SaaS", to: "/our-work/employee-management-saas" },
        { label: "Big Bang Tech Solutions", to: "/our-work/big-bang-tech-solutions" },
        { label: "Explore All Services", to: "/services", primary: true },
      ];
    case "Healthcare SEO":
      return [
        { label: "Dental Clinics Web & SEO", to: "/industries/dental-clinics" },
        { label: "Hospitals & Clinics", to: "/industries/hospitals-clinics" },
        { label: "Local SEO", to: "/local-seo" },
        { label: "Google Business Profile", to: "/google-business-profile-optimisation" },
        { label: "Precision Root Canal Work", to: "/our-work/precision-root-canal" },
        { label: "Orchid Dental Case Study", to: "/our-work/orchid-dental" },
      ];
    case "Lead Generation":
    case "Industry SEO":
      return [
        { label: "Solar Companies SEO", to: "/industries/solar-companies" },
        { label: "Interior Designers SEO", to: "/industries/interior-designers" },
        { label: "Real Estate SEO", to: "/industries/real-estate" },
        { label: "Construction Companies", to: "/industries/construction-companies" },
        { label: "Local SEO Services", to: "/local-seo" },
        { label: "All Industries", to: "/industries", primary: true },
      ];
    case "SEO":
    case "Local SEO":
    case "AI Search":
    case "Performance & SEO":
    case "Content & SEO":
      return [
        { label: "SEO Services", to: "/seo" },
        { label: "Local SEO", to: "/local-seo" },
        { label: "Google Business Profile", to: "/google-business-profile-optimisation" },
        { label: "Website Speed Optimisation", to: "/website-speed-optimisation" },
        { label: "SEO Content Writing", to: "/seo-content-writing" },
        { label: "All Industries", to: "/industries", primary: true },
      ];
    default:
      return [
        { label: "Website Design & Development", to: "/web-design" },
        { label: "UI/UX Design", to: "/ui-ux-design" },
        { label: "Website Redesign", to: "/website-redesign" },
        { label: "WordPress Website Design", to: "/wordpress-website-design" },
        { label: "Website Maintenance", to: "/website-maintenance" },
        { label: "Portfolio Case Studies", to: "/our-work", primary: true },
      ];
  }
};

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
