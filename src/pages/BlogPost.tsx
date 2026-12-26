import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ImageIcon,
  Info,
  List,
  RefreshCw,
  Share2,
  Sparkles,
  User,
} from "lucide-react";
import FadeInView from "@/components/FadeInView";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";
import NotFound from "@/pages/NotFound";
import { articleSchema, faqSchema, SITE_URL } from "@/lib/schema";
import { SITE } from "@/lib/site";
import {
  extractPostFaqs,
  extractPostToc,
  formatDate,
  getContextualLinksForPost,
  getPost,
  getPostTopicGroup,
  getRelatedPosts,
  readingTime,
  toHeadingId,
  type BlogBlock,
} from "@/lib/blog";
import { PAGE_BANNERS } from "@/lib/banners";

/** Renders **bold** and [links](url) inside a plain-text block. */
const renderInline = (text: string): ReactNode[] => {
  const nodes: ReactNode[] = [];
  const pattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const token = match[0];

    if (token.startsWith("**")) {
      nodes.push(<strong key={key++} className="font-semibold text-foreground">{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link) {
        const [, label, href] = link;
        nodes.push(
          href.startsWith("http") ? (
            <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary">
              {label}
            </a>
          ) : (
            <Link key={key++} to={href} className="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary">
              {label}
            </Link>
          )
        );
      } else {
        nodes.push(token);
      }
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
};

const Block = ({ block, headingId }: { block: BlogBlock; headingId?: string }) => {
  switch (block.t) {
    case "h2":
      return (
        <h2 id={headingId} className="mt-10 mb-4 scroll-mt-24 text-2xl font-bold text-foreground">
          {block.c}
        </h2>
      );
    case "h3":
      return <h3 className="mt-7 mb-3 text-lg font-semibold text-foreground">{block.c}</h3>;
    case "p":
      return <p className="mb-5 leading-relaxed text-slate-800">{renderInline(block.c)}</p>;
    case "ul":
      return (
        <ul className="mb-6 space-y-2.5 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-slate-800">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-slate-800">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mb-6 overflow-x-auto rounded-xl ring-1 ring-border">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-blue-50/80">
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold text-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-border">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-medium text-foreground" : "text-slate-800"}`}>
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <div className="mb-6 flex gap-3 rounded-xl bg-blue-50/80 p-4 ring-1 ring-primary/10">
          <Info size={18} className="mt-0.5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-slate-800">{renderInline(block.c)}</p>
        </div>
      );
    case "cta":
      return (
        <div className="my-8 rounded-2xl bg-primary p-6 text-center sm:p-8">
          <p className="mb-5 text-white/90 leading-relaxed">{block.c}</p>
          <Link
            to={block.to}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary transition-all hover:bg-white/90 active:scale-95"
          >
            {block.label} <ArrowRight size={16} />
          </Link>
        </div>
      );
    default:
      return null;
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);
  const post = getPost(slug);

  if (!post) return <NotFound />;

  const path = `/blogs/${post.slug}`;
  const fullUrl = `${SITE_URL}${path}`;
  const related = getRelatedPosts(post, 4);
  const toc = extractPostToc(post);
  const faqs = extractPostFaqs(post);
  const contextualLinks = getContextualLinksForPost(post);

  const headingIds = new Map<string, number>();
  const h2IdFor = (heading: string) => {
    const base = toHeadingId(heading) || "section";
    const count = (headingIds.get(base) || 0) + 1;
    headingIds.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${post.h1} - ${fullUrl}`)}`;

  const schemas = [
    articleSchema({
      headline: post.h1,
      description: post.description,
      path,
      image: post.image,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
    }),
    ...(faqs.length > 0 ? [faqSchema(faqs)] : []),
  ];

  return (
    <div>
      <SEO
        title={post.seoTitle}
        description={post.description}
        keywords={[post.primaryKeyword, ...post.supportingKeywords].join(", ")}
        canonical={path}
        ogType="article"
        ogImage={post.image}
        breadcrumbs={[
          { name: "Blog", path: "/blogs" },
          { name: post.h1, path },
        ]}
        schema={schemas}
      />

      {/* Article header */}
      <article>
        <header className="relative overflow-hidden py-12 sm:py-16">
          <img src={PAGE_BANNERS.blog} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 to-blue-800/75" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/70">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/blogs" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-white/90">{getPostTopicGroup(post.category)}</span>
            </nav>

            <span className="mb-4 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              {post.category}
            </span>
            <h1 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              {post.h1}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <User size={14} className="text-white/70" /> By{" "}
                <Link to="/about" className="font-semibold text-white hover:underline">
                  {SITE.founderName}
                </Link>{" "}
                <span className="text-white/65">• Web Design &amp; SEO Specialist</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} className="text-white/70" /> Published {formatDate(post.datePublished)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-white/70" /> {readingTime(post)} min read
              </span>
            </div>
          </div>
        </header>

        {/* Body + Sticky Reader Sidebar with balanced side spacing */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
          {/* Mobile collapsible Table of Contents */}
          {toc.length > 0 && (
            <details className="mb-6 rounded-2xl bg-slate-50/90 p-4 ring-1 ring-slate-200/80 lg:hidden">
              <summary className="flex cursor-pointer items-center justify-between text-sm font-bold text-foreground">
                <span className="inline-flex items-center gap-2">
                  <List size={15} className="text-primary" /> In This Guide
                </span>
                <ChevronDown size={16} className="text-slate-500" />
              </summary>
              <nav aria-label="Article table of contents" className="mt-3 border-t border-slate-200/80 pt-3">
                <ol className="space-y-2 text-sm">
                  {toc.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-start gap-2 text-slate-700 hover:text-primary"
                      >
                        <span className="mt-0.5 font-mono text-xs font-bold text-primary/70">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.text}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          )}

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
            <FadeInView className="min-w-0">
              {post.image && (
                <div className="mb-8">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="aspect-[16/9] w-full rounded-2xl object-cover shadow-lg ring-1 ring-primary/10"
                  />
                </div>
              )}

              <div className="text-[16px]">
                {post.blocks.map((block, i) => (
                  <Block
                    key={i}
                    block={block}
                    headingId={block.t === "h2" ? h2IdFor(block.c) : undefined}
                  />
                ))}
              </div>

              {/* Meta Footer + Share */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw size={13} className="text-primary" /> Last updated {formatDate(post.dateModified)}
                  </span>
                  <Link to="/blogs" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:gap-2.5 transition-all">
                    <ArrowLeft size={14} /> Back to all articles
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 font-semibold text-slate-700 hover:bg-blue-50 hover:text-primary transition-colors"
                  >
                    {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    {copied ? "Copied!" : "Copy link"}
                  </button>
                  <a
                    href={whatsappShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-700 ring-1 ring-emerald-200/80 hover:bg-emerald-100 transition-colors"
                  >
                    <Share2 size={13} /> WhatsApp
                  </a>
                </div>
              </div>

              {/* Author Bio Card */}
              <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-blue-50/70 p-5 ring-1 ring-primary/15 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-sm">
                    MP
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                      Written By
                    </p>
                    <p className="text-base font-bold text-foreground">
                      {SITE.founderName}
                    </p>
                    <p className="text-xs font-semibold text-slate-600">
                      Founder, Web Design &amp; SEO Specialist at {SITE.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      Working directly with business owners on fast websites, technical SEO, and practical conversion growth in Coimbatore and worldwide.
                    </p>
                  </div>
                </div>
                <Link
                  to="/about"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-white px-4 py-2 text-xs font-semibold text-primary ring-1 ring-primary/20 hover:bg-blue-50 sm:self-center"
                >
                  About Author <ArrowRight size={13} />
                </Link>
              </div>

              {/* Contextually Matched Services, Industries & Case Studies */}
              <div className="mt-6 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/80">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Related Services &amp; Work
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  {contextualLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`rounded-lg bg-white px-3 py-1.5 transition-colors ${item.primary
                        ? "text-primary ring-1 ring-primary/20 hover:bg-blue-50"
                        : "text-slate-700 ring-1 ring-slate-200 hover:text-primary"
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </FadeInView>

            {/* Desktop Sticky Reader Sidebar */}
            <aside className="hidden space-y-5 lg:sticky lg:top-24 lg:block" aria-label="Article navigation sidebar">
              {toc.length > 0 && (
                <div className="rounded-2xl bg-card p-5 shadow-medical ring-1 ring-primary/10">
                  <p className="mb-3.5 flex items-center gap-2 text-sm font-bold text-foreground">
                    <List size={15} className="text-primary" /> In This Guide
                  </p>
                  <nav aria-label="Table of contents">
                    <ol className="space-y-2 text-xs">
                      {toc.map((item, idx) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="flex items-start gap-2 rounded-lg px-2 py-1 text-slate-700 transition-colors hover:bg-blue-50/70 hover:text-primary"
                          >
                            <span className="mt-0.5 font-mono text-[11px] font-bold text-primary/70">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="leading-snug">{item.text}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>
              )}

              <div className="rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 p-5 text-white shadow-medical">
                <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-100">
                  <Sparkles size={11} /> Free Website &amp; SEO Audit
                </span>
                <p className="mb-2 text-base font-bold text-white">
                  Need Help Fixing This?
                </p>
                <p className="mb-4 text-xs leading-relaxed text-blue-100/90">
                  Share your domain or business goal and we will send an honest review within 1 hour.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-primary transition-all hover:bg-blue-50"
                >
                  Request Free Audit <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Dynamic Topic-Matched Related Articles */}
      {related.length > 0 && (
        <section className="bg-blue-50/80 py-14">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Continue reading</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blogs/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-medical ring-1 ring-primary/10 transition-transform hover:-translate-y-1"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    {p.image ? (
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-blue-50 text-primary/60">
                        <ImageIcon size={22} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                      {p.category}
                    </p>
                    <h3 className="text-sm font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                      {p.h1}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Need help with your website or SEO?"
        subtitle="Tell us about your business and goals - we'll recommend the right approach to bring you more enquiries, with no obligation and a guaranteed 1-hour reply."
        buttonText="Get a Free Quote"
        to="/contact"
      />
    </div>
  );
};

export default BlogPost;
