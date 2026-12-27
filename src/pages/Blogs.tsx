import { useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  ImageIcon,
  Layers,
  Search,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";
import { blogCollectionSchema } from "@/lib/schema";
import { BLOG_POSTS, formatDate, readingTime, type BlogPost } from "@/lib/blog";
import { PAGE_BANNERS } from "@/lib/banners";
import { SITE } from "@/lib/site";
import founderPfp from "@/assets/founder-pfp.webp";

const POSTS_PER_PAGE = 9;

type TopicGroup =
  | "All"
  | "Web Design & UX"
  | "SEO & Local Search"
  | "Branding & Growth"
  | "Industry Guides";

const TOPIC_GROUPS: { name: Exclude<TopicGroup, "All">; rawCategories: string[] }[] = [
  {
    name: "Web Design & UX",
    rawCategories: [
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
    name: "SEO & Local Search",
    rawCategories: ["SEO", "Local SEO", "AI Search", "Performance & SEO"],
  },
  {
    name: "Branding & Growth",
    rawCategories: ["Branding", "Conversion & Web Design", "Content & SEO"],
  },
  {
    name: "Industry Guides",
    rawCategories: ["Healthcare SEO", "Lead Generation", "Industry SEO"],
  },
];

const getTopicGroup = (rawCategory: string): Exclude<TopicGroup, "All"> => {
  const found = TOPIC_GROUPS.find((g) => g.rawCategories.includes(rawCategory));
  return found ? found.name : "Branding & Growth";
};

const FEATURED_SLUGS = [
  "website-design-cost-coimbatore-2026",
  "rank-business-google-maps-coimbatore",
  "website-design-company-coimbatore-guide",
  "seo-services-coimbatore-business-guide",
];

const QUICK_SERVICES = [
  { label: "Website Design & Development", to: "/web-design" },
  { label: "SEO Services", to: "/seo" },
  { label: "Local SEO", to: "/local-seo" },
  { label: "Google Business Profile", to: "/google-business-profile-optimisation" },
  { label: "Branding & Logo Design", to: "/branding" },
  { label: "UI/UX Design", to: "/ui-ux-design" },
  { label: "E-Commerce Website Design", to: "/ecommerce-website-design" },
];

const searchableText = (post: BlogPost) =>
  [
    post.h1,
    post.seoTitle,
    post.description,
    post.category,
    getTopicGroup(post.category),
    post.primaryKeyword,
    ...post.supportingKeywords,
  ]
    .join(" ")
    .toLowerCase();

const Blogs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "All";
  const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);

  const validCategories = useMemo(
    () => new Set<string>(["All", ...TOPIC_GROUPS.map((g) => g.name)]),
    []
  );

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(
    validCategories.has(initialCategory) ? initialCategory : "All"
  );
  const [currentPage, setCurrentPage] = useState(
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1
  );

  const workspaceRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => [
      { name: "All", count: BLOG_POSTS.length },
      ...TOPIC_GROUPS.map((group) => ({
        name: group.name,
        count: BLOG_POSTS.filter((post) => getTopicGroup(post.category) === group.name).length,
      })),
    ],
    []
  );

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || getTopicGroup(post.category) === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return searchableText(post).includes(normalizedQuery);
    });
  }, [query, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(() => {
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, safePage]);

  const featuredPosts = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => BLOG_POSTS.find((p) => p.slug === slug)).filter(
        (p): p is BlogPost => Boolean(p)
      ),
    []
  );

  const syncUrlParams = (nextQ: string, nextCat: string, nextPage: number) => {
    const next = new URLSearchParams();
    if (nextQ.trim()) next.set("q", nextQ.trim());
    if (nextCat !== "All") next.set("category", nextCat);
    if (nextPage > 1) next.set("page", String(nextPage));
    setSearchParams(next, { replace: true });
  };

  const scrollToWorkspace = () => {
    if (typeof window === "undefined") return;
    workspaceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setCurrentPage(1);
    syncUrlParams(val, activeCategory, 1);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
    syncUrlParams(query, cat, 1);
    scrollToWorkspace();
  };

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    syncUrlParams(query, activeCategory, clamped);
    scrollToWorkspace();
  };

  const handleReset = () => {
    setQuery("");
    setActiveCategory("All");
    setCurrentPage(1);
    setSearchParams({}, { replace: true });
  };

  const startIndex = filteredPosts.length === 0 ? 0 : (safePage - 1) * POSTS_PER_PAGE + 1;
  const endIndex = Math.min(safePage * POSTS_PER_PAGE, filteredPosts.length);

  return (
    <div>
      <SEO
        title="Blog - Website Design & SEO Guides from Zyra Digitals"
        description="Practical guides on website design, local SEO and getting found on Google and AI search, written for businesses in Coimbatore and across India."
        keywords="website design blog, SEO guides, local SEO Coimbatore, AI search optimisation, website cost guide, web design tips"
        canonical="/blogs"
        breadcrumbs={[{ name: "Blog", path: "/blogs" }]}
        schema={blogCollectionSchema(
          BLOG_POSTS.map((p) => ({
            title: p.h1,
            path: `/blogs/${p.slug}`,
            datePublished: p.datePublished,
          }))
        )}
      />

      <PageBanner
        image={PAGE_BANNERS.blog}
        title="Insights & Guides"
        subtitle="Practical advice on websites and SEO - how to get discovered on Google and AI search, and turn that visibility into enquiries."
        badge="Zyra Digitals Blog"
      />

      <section className="bg-white py-10 sm:py-14">
        <div
          ref={workspaceRef}
          id="blog-workspace"
          className="w-full scroll-mt-24 px-4 sm:px-6 lg:px-8"
        >
          {/* Editorial Intro + Top Search Toolbar */}
          <div className="mb-8 flex flex-col gap-5 rounded-2xl bg-slate-50/80 p-5 ring-1 ring-slate-200/80 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Latest Articles ({BLOG_POSTS.length} Guides)
              </p>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Straightforward answers for business owners
              </h2>
              <div className="mt-2 flex items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
                <img
                  src={founderPfp}
                  alt={SITE.founderName}
                  className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-primary/20"
                />
                <span>By {SITE.founderName}, Founder</span>
              </div>
            </div>

            <div className="w-full lg:max-w-md">
              <label htmlFor="blog-search" className="sr-only">
                Search blog guides
              </label>
              <div className="relative flex items-center">
                <Search
                  size={18}
                  className="pointer-events-none absolute left-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search SEO, WordPress, Logo, Coimbatore..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-foreground shadow-sm transition-colors placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange("")}
                    aria-label="Clear search query"
                    className="absolute right-3 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>
                  {filteredPosts.length === 0
                    ? "0 matching articles"
                    : `Showing ${startIndex}-${endIndex} of ${filteredPosts.length} ${
                        filteredPosts.length === 1 ? "guide" : "guides"
                      }`}
                </span>
                {(activeCategory !== "All" || query.trim() !== "") && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-semibold text-primary hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Mobile quick category strip */}
          <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2 lg:hidden">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryChange(cat.name)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-primary text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-primary"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Full-Width Main + Right-Aligned Sidebar Workspace */}
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_310px] xl:gap-8">
            {/* Main Column: 9-Per-Page Blog Grid + Pagination */}
            <div className="min-w-0">
              {paginatedPosts.length === 0 ? (
                <div className="rounded-2xl bg-slate-50/80 p-10 text-center ring-1 ring-slate-200/80">
                  <Search size={36} className="mx-auto mb-4 text-primary/60" />
                  <h3 className="mb-2 text-xl font-bold text-foreground">No guides matched your search</h3>
                  <p className="mx-auto mb-6 max-w-md text-sm text-muted">
                    Try another service keyword such as Website Design, SEO, Branding, Google Maps, or reset your category filter.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {["Coimbatore", "SEO", "Website", "Google Maps"].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleQueryChange(term)}
                        className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-primary ring-1 ring-primary/20 hover:bg-blue-50"
                      >
                        Try "{term}"
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary/90"
                    >
                      Show All Articles
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {paginatedPosts.map((post, idx) => {
                      const topicGroup = getTopicGroup(post.category);
                      return (
                        <article
                          key={post.slug}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-medical ring-1 ring-primary/10 transition-all duration-300 hover:-translate-y-1 hover:ring-primary/25"
                        >
                          <Link
                            to={`/blogs/${post.slug}`}
                            className="block aspect-[16/9] overflow-hidden bg-slate-100"
                          >
                            {post.image ? (
                              <img
                                src={post.image}
                                alt={post.imageAlt}
                                loading={idx < 3 && safePage === 1 ? "eager" : "lazy"}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-50 to-blue-50/90 p-4 text-center">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary/70 ring-1 ring-blue-100">
                                  <ImageIcon size={20} />
                                </div>
                                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                                  Cover Image Coming Soon
                                </span>
                              </div>
                            )}
                          </Link>

                          <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <div className="mb-3 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => handleCategoryChange(topicGroup)}
                                className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary hover:bg-primary/15"
                              >
                                {topicGroup}
                              </button>
                              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted">
                                <Clock size={12} className="text-primary" />
                                {readingTime(post)} min read
                              </span>
                            </div>

                            <h3 className="mb-3 text-lg font-bold leading-snug text-foreground">
                              <Link
                                to={`/blogs/${post.slug}`}
                                className="transition-colors hover:text-primary"
                              >
                                {post.h1}
                              </Link>
                            </h3>

                            <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-700">
                              {post.description}
                            </p>

                            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                              <span className="inline-flex items-center gap-1.5 text-muted">
                                <CalendarDays size={13} className="text-primary" />
                                {formatDate(post.datePublished)}
                              </span>
                              <Link
                                to={`/blogs/${post.slug}`}
                                className="inline-flex items-center gap-1 font-semibold text-primary transition-all group-hover:gap-2"
                              >
                                Read guide <ArrowRight size={14} />
                              </Link>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <nav
                      aria-label="Blog pagination"
                      className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-50/80 px-5 py-4 ring-1 ring-slate-200/80 sm:flex-row"
                    >
                      <p className="text-xs font-medium text-muted sm:text-sm">
                        Page <span className="font-semibold text-foreground">{safePage}</span> of{" "}
                        <span className="font-semibold text-foreground">{totalPages}</span>{" "}
                        <span className="text-slate-400">•</span> {filteredPosts.length} guides
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handlePageChange(safePage - 1)}
                          disabled={safePage === 1}
                          aria-label="Previous page"
                          className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-blue-50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          <ChevronLeft size={15} />
                          Prev
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => {
                          const isActive = pageNum === safePage;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => handlePageChange(pageNum)}
                              aria-current={isActive ? "page" : undefined}
                              className={`min-w-[38px] rounded-xl px-3 py-2 text-xs font-bold transition-all ${
                                isActive
                                  ? "bg-primary text-white shadow-sm ring-1 ring-primary"
                                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50 hover:text-primary"
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => handlePageChange(safePage + 1)}
                          disabled={safePage === totalPages}
                          aria-label="Next page"
                          className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition-colors hover:bg-blue-50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          Next
                          <ChevronRight size={15} />
                        </button>
                      </div>
                    </nav>
                  )}
                </>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-24" aria-label="Blog sidebar">
              {/* Categories Widget (5 options total) */}
              <div className="rounded-2xl bg-card p-5 shadow-medical ring-1 ring-primary/10">
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-base font-bold text-foreground">
                    <Tag size={16} className="text-primary" />
                    Categories
                  </h3>
                  {activeCategory !== "All" && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange("All")}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  {categories.map((cat) => {
                    const isSelected = activeCategory === cat.name;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => handleCategoryChange(cat.name)}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-primary text-white shadow-sm"
                            : "bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-primary"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            isSelected ? "bg-white/20 text-white" : "bg-white text-slate-500 ring-1 ring-slate-200/80"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Popular Coimbatore Guides Widget */}
              <div className="rounded-2xl bg-card p-5 shadow-medical ring-1 ring-primary/10">
                <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-foreground">
                  <BookOpen size={16} className="text-primary" />
                  Popular Guides
                </h3>
                <div className="space-y-4">
                  {featuredPosts.map((post) => (
                    <Link
                      key={post.slug}
                      to={`/blogs/${post.slug}`}
                      className="group flex items-start gap-3 rounded-xl p-1.5 -mx-1.5 transition-colors hover:bg-slate-50"
                    >
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.imageAlt}
                          loading="lazy"
                          className="aspect-[16/9] w-24 shrink-0 rounded-lg object-cover ring-1 ring-slate-200/80"
                        />
                      ) : (
                        <div className="flex aspect-[16/9] w-24 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-primary/60 ring-1 ring-slate-200/80">
                          <ImageIcon size={16} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                          {getTopicGroup(post.category)}
                        </p>
                        <p className="text-xs font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                          {post.h1}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Services Navigation */}
              <div className="rounded-2xl bg-slate-50/90 p-5 ring-1 ring-slate-200/80">
                <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-foreground">
                  <Layers size={16} className="text-primary" />
                  Explore Our Services
                </h3>
                <ul className="space-y-2 text-sm">
                  {QUICK_SERVICES.map((svc) => (
                    <li key={svc.to}>
                      <Link
                        to={svc.to}
                        className="flex items-center justify-between rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/70 transition-all hover:text-primary hover:ring-primary/30"
                      >
                        <span>{svc.label}</span>
                        <ArrowRight size={13} className="text-primary" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Audit CTA Card */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-6 text-white shadow-medical">
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-100">
                  <Sparkles size={12} /> Free Growth Review
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">
                  Want More Leads From Google?
                </h3>
                <p className="mb-5 text-xs leading-relaxed text-blue-100/90">
                  Get a practical review of your website speed, local SEO visibility, and conversion gaps — replied within 1 hour.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-primary transition-all hover:bg-blue-50 active:scale-[0.98]"
                >
                  Request a Free Audit <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>

          {/* Complete Crawlable Archive Directory (ensures all 23 articles stay 1-click reachable in SSR HTML) */}
          <div className="mt-14 rounded-2xl bg-slate-50/75 p-6 ring-1 ring-slate-200/80 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-foreground">All Published Guides Directory</h3>
              <span className="text-xs font-medium text-muted">{BLOG_POSTS.length} complete resources</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.map((post, idx) => (
                <Link
                  key={post.slug}
                  to={`/blogs/${post.slug}`}
                  className="group flex items-start gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs ring-1 ring-slate-200/70 transition-all hover:ring-primary/35"
                >
                  <span className="mt-0.5 font-mono text-[11px] font-bold text-primary/70">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold leading-snug text-slate-700 group-hover:text-primary transition-colors">
                    {post.h1}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to put these strategies to work?"
        subtitle="Get a custom plan for your website and SEO - tailored to your industry, your local market and your budget."
        buttonText="Request a Quote"
        to="/contact"
      />
    </div>
  );
};

export default Blogs;
