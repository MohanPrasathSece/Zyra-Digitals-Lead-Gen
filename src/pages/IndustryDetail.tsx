import { useParams, Link, Navigate } from "react-router-dom";
import { CheckCircle2, ArrowRight, BookOpen, Layers, Sparkles, LayoutGrid } from "lucide-react";
import FadeInView from "@/components/FadeInView";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";
import HomeFAQ from "@/components/HomeFAQ";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { getIndustry, INDUSTRIES } from "@/lib/site";
import { getIndustryDetail } from "@/lib/industryDetails";
import { getIndustryIcon } from "@/lib/industryIcons";
import { getIndustryImage } from "@/lib/industryImages";
import { getProject } from "@/lib/projects";
import { getPost } from "@/lib/blog";

const IndustryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustry(slug);

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const Icon = getIndustryIcon(industry.slug);
  const media = getIndustryImage(industry.slug);
  const image = media.url;
  const detail = getIndustryDetail(industry.slug);
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);
  const relatedProjects = (detail?.relatedProjectSlugs ?? [])
    .map((s) => getProject(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const relatedBlogs = (detail?.relatedBlogSlugs ?? [])
    .map((s) => getPost(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const seoTitle = detail?.seoTitle ?? `${industry.name} Web Design & SEO`;
  const seoDesc =
    detail?.seoDescription ??
    `${industry.description} Zyra Digitals builds high-converting websites and SEO for ${industry.name.toLowerCase()} - designed to generate more leads. Working 100% online, serving clients worldwide.`;

  return (
    <div>
      <SEO
        title={seoTitle}
        description={seoDesc}
        keywords={`web design for ${industry.name.toLowerCase()}, website design for ${industry.name.toLowerCase()}, SEO for ${industry.name.toLowerCase()}, ${industry.name.toLowerCase()} website, lead generation for ${industry.name.toLowerCase()}, ${industry.name} marketing`}
        canonical={`/industries/${industry.slug}`}
        breadcrumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
        schema={[
          serviceSchema({
            name: `Web Design & SEO for ${industry.name}`,
            description: seoDesc,
            serviceType: `Website design and SEO for ${industry.name}`,
            path: `/industries/${industry.slug}`,
          }),
          ...(detail?.faqs?.length ? [faqSchema(detail.faqs)] : []),
        ]}
      />
      <PageBanner
        image={image}
        title={industry.name}
        subtitle={industry.tagline}
        badge="Industry"
      />

      {/* Overview (no image on the right; structured What We Do panel instead) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start max-w-6xl mx-auto">
            <FadeInView className="lg:col-span-7">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <Icon size={26} className="text-primary" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                How We Help
              </p>
              <h2 className="text-foreground mb-6">
                Websites that bring you more {industry.name.toLowerCase().replace(/s$/, "")} customers
              </h2>
              <p className="text-base text-muted leading-relaxed mb-5">{industry.description}</p>
              {detail?.overviewParagraphs.map((para) => (
                <p key={para.slice(0, 32)} className="text-base text-muted leading-relaxed mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </FadeInView>

            <FadeInView delay={0.12} className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                  What We Do
                </p>
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-5">
                  {detail?.rightCardTitle ?? `Built specifically for ${industry.name}`}
                </h3>
                <ul className="space-y-3.5 mb-6">
                  {(detail?.rightCardPoints ?? industry.offerings.slice(0, 4)).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 size={17} className="text-primary mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-primary-muted p-5 text-center border border-primary/15">
                  <p className="text-2xl sm:text-3xl font-bold text-primary font-mono">{industry.statValue}</p>
                  <p className="text-xs sm:text-sm text-muted mt-1">{industry.statLabel}</p>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Detailed How We Help & What We Build Steps */}
      {detail?.howWeHelpSteps && detail.howWeHelpSteps.length > 0 && (
        <section className="py-16 sm:py-20 bg-slate-50/70 border-y border-slate-200/70">
          <div className="container mx-auto px-6 max-w-6xl">
            <FadeInView>
              <div className="max-w-3xl mx-auto text-center mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                  Our Execution Approach
                </p>
                <h2 className="text-foreground text-2xl sm:text-3xl font-bold mb-3">
                  {detail.howWeHelpTitle}
                </h2>
                <p className="text-sm sm:text-base text-muted">
                  A transparent breakdown of what we design, engineer and optimise for {industry.name.toLowerCase()}.
                </p>
              </div>
            </FadeInView>

            <div className="grid md:grid-cols-2 gap-6">
              {detail.howWeHelpSteps.map((item, idx) => (
                <FadeInView key={item.step} delay={idx * 0.08} className="h-full">
                  <div className="h-full rounded-2xl bg-white p-6 sm:p-7 shadow-sm ring-1 ring-slate-200/80 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                        {item.step}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-foreground">{item.title}</h3>
                    </div>
                    <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
                      {item.whatWeDo}
                    </p>
                    <div className="rounded-xl bg-blue-50/80 px-4 py-3 border border-blue-100">
                      <p className="text-xs font-semibold text-primary">
                        Outcome: <span className="font-medium text-slate-700">{item.outcome}</span>
                      </p>
                    </div>
                  </div>
                </FadeInView>
              ))}
            </div>

            {detail.pagesWeBuild && detail.pagesWeBuild.length > 0 && (
              <div className="mt-12 rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-slate-200/80 shadow-sm">
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-1 flex items-center gap-1.5">
                      <LayoutGrid size={14} /> Website Architecture
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {detail.pagesWeBuildTitle}
                    </h3>
                  </div>
                  <Link to="/contact" className="text-xs sm:text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                    Discuss this blueprint <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {detail.pagesWeBuild.map((pg) => (
                    <div key={pg.name} className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
                      <h4 className="text-sm font-bold text-foreground mb-1.5">{pg.name}</h4>
                      <p className="text-xs text-muted leading-relaxed">{pg.purpose}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Industry-specific challenges */}
      {detail?.challenges && detail.challenges.length > 0 && (
        <section className="py-16 bg-blue-50/70 border-b border-slate-200/70">
          <div className="container mx-auto px-6">
            <FadeInView>
              <div className="max-w-2xl mx-auto text-center mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                  Industry Challenges We Solve
                </p>
                <h2 className="text-foreground">{detail.challengesTitle}</h2>
              </div>
            </FadeInView>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {detail.challenges.map((ch, idx) => (
                <FadeInView key={ch.title} delay={idx * 0.08}>
                  <div className="bg-white rounded-2xl p-6 shadow-medical ring-1 ring-primary/10 h-full">
                    <h3 className="text-base font-bold text-foreground mb-2">{ch.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{ch.detail}</p>
                  </div>
                </FadeInView>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What's included */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <FadeInView>
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-base font-semibold text-primary uppercase tracking-wider mb-3">What's Included</p>
              <h2 className="text-foreground mb-4">Everything you need to grow online</h2>
              <p className="text-base text-muted">
                A complete package designed specifically for {industry.name.toLowerCase()}.
              </p>
            </div>
          </FadeInView>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {industry.offerings.map((offering, i) => (
              <FadeInView key={offering} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 shadow-md h-full flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <p className="text-base text-foreground">{offering}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Services, Related Work & Guides (Internal Linking) */}
      {detail && (
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="container mx-auto px-6 max-w-6xl space-y-14">
            {/* Recommended Services */}
            <div>
              <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2 flex items-center gap-1.5">
                    <Layers size={14} /> Recommended Services
                  </p>
                  <h2 className="text-foreground text-2xl sm:text-3xl font-bold">
                    Services tailored for {industry.name.toLowerCase()}
                  </h2>
                </div>
                <Link to="/services" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                  Explore all services <ArrowRight size={15} />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {detail.recommendedServices.map((svc) => (
                  <Link
                    key={svc.to}
                    to={svc.to}
                    className="group flex flex-col rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:bg-blue-50/70 hover:ring-primary/30"
                  >
                    <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {svc.label}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted leading-relaxed flex-1">{svc.note}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      View service <ArrowRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Portfolio Projects */}
            {relatedProjects.length > 0 && (
              <div>
                <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2 flex items-center gap-1.5">
                      <Sparkles size={14} /> Portfolio Case Studies
                    </p>
                    <h2 className="text-foreground text-2xl sm:text-3xl font-bold">
                      Relevant website projects we have built
                    </h2>
                  </div>
                  <Link to="/our-work" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
                    Browse all portfolio projects <ArrowRight size={15} />
                  </Link>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/our-work/${proj.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-medical ring-1 ring-slate-200/80 transition-all hover:-translate-y-1"
                    >
                      {proj.image && (
                        <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                          <img
                            src={proj.image}
                            alt={`${proj.name} website design`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                          {proj.industry}
                        </span>
                        <h3 className="mt-1 font-bold text-foreground group-hover:text-primary transition-colors">
                          {proj.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-muted line-clamp-2 flex-1">{proj.description}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                          View case study <ArrowRight size={13} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Helpful Blog Guides */}
            {relatedBlogs.length > 0 && (
              <div className="rounded-2xl bg-blue-50/70 p-6 sm:p-8 ring-1 ring-primary/10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <BookOpen size={18} className="text-primary" /> Helpful guides before you start
                  </h2>
                  <Link to="/blogs" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
                    Read all articles <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {relatedBlogs.map((post) => (
                    <Link
                      key={post.slug}
                      to={`/blogs/${post.slug}`}
                      className="group rounded-xl bg-white p-4 ring-1 ring-slate-200/80 transition-colors hover:ring-primary/30"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{post.category}</p>
                      <h3 className="mt-1 text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                        {post.h1}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Industry FAQs */}
      {detail?.faqs && detail.faqs.length > 0 && (
        <HomeFAQ
          items={detail.faqs}
          heading={`${industry.name} Website & SEO - Frequently Asked Questions`}
        />
      )}

      {/* Lead generation form */}
      <LeadForm
        title={`Get Your Free ${industry.name} Website Quote`}
        subtitle={`Tell us about your ${industry.name.toLowerCase()} business and we'll send a free website and SEO audit plus a custom proposal - reply guaranteed within 1 hour.`}
        buttonText="Request My Free Quote"
        defaultService="Website Design"
        badge="Free Proposal"
      />

      {/* Other industries */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <FadeInView>
            <div className="text-center mb-12">
              <h2 className="text-foreground mb-4">Explore other industries</h2>
              <p className="text-muted">We help businesses across many sectors grow online.</p>
            </div>
          </FadeInView>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {others.map((other, i) => {
              const OtherIcon = getIndustryIcon(other.slug);
              const otherMedia = getIndustryImage(other.slug);
              return (
                <FadeInView key={other.slug} delay={(i % 3) * 0.08}>
                  <Link
                    to={`/industries/${other.slug}`}
                    className="group flex flex-col overflow-hidden bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 h-full"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={otherMedia.url}
                        alt={otherMedia.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                        <OtherIcon size={18} className="text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">{other.name}</h3>
                      <p className="text-sm text-muted mb-4 flex-1">{other.tagline}</p>
                      <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                        Learn more <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to grow your ${industry.name.toLowerCase()} business?`}
        subtitle="Get a free website and SEO audit, plus a proposal tailored to your goals - no obligation."
        buttonText="Get a Free Quote"
        to="/contact"
      />
    </div>
  );
};

export default IndustryDetail;
