import { ArrowRight, Check, CalendarClock, Code2, Globe, Layout, Rocket, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import FadeInView from "@/components/FadeInView";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";
import HomeFAQ, { serviceFaqs } from "@/components/HomeFAQ";
import LeadForm from "@/components/LeadForm";
import ProjectCard from "@/components/ProjectCard";
import SEO from "@/components/SEO";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { PAGE_BANNERS } from "@/lib/banners";
import { PROJECTS } from "@/lib/projects";

const websiteTypes = [
  {
    title: "Portfolio Website",
    desc: "Showcase your work with a clean, image-led gallery that turns visitors into enquiries.",
    icon: Layout,
  },
  {
    title: "E-commerce Website",
    desc: "Sell online with product pages, secure checkout and a smooth buying experience.",
    icon: ShoppingCart,
  },
  {
    title: "SaaS Website",
    desc: "Explain your product clearly with feature pages, pricing and demo request forms.",
    icon: Code2,
  },
  {
    title: "Business Website",
    desc: "A professional multi-page website that builds trust and generates qualified leads.",
    icon: Globe,
  },
  {
    title: "Landing Page",
    desc: "Single-page campaigns designed to turn your ad traffic into real enquiries.",
    icon: Rocket,
  },
  {
    title: "Booking Website",
    desc: "Let customers book your services online 24/7 - no back-and-forth messages.",
    icon: CalendarClock,
  },
];

const packages = [
  {
    name: "Professional",
    tag: "Professional Website",
    summary: "For freelancers, professionals and personal brands",
    features: [
      "Up to 5 pages",
      "Custom, mobile-first design",
      "Unlimited revisions till delivery",
      "Project / work gallery",
      "Enquiry form with email alerts",
      "Basic on-page SEO",
      "Contact + WhatsApp buttons",
    ],
    featured: false,
  },
  {
    name: "Business",
    tag: "Business Website",
    summary: "For service businesses that want more leads",
    features: [
      "Up to 12 pages",
      "Conversion-focused layouts",
      "Unlimited revisions till delivery",
      "Service pages + landing pages",
      "Blog & content setup",
      "Full on-page SEO & schema",
      "Google Analytics & lead tracking",
      "1 month free support",
    ],
    featured: true,
  },
  {
    name: "Corporate",
    tag: "Corporate Website",
    summary: "For established businesses, corporate firms & online stores",
    features: [
      "Unlimited products & categories",
      "Secure payment gateway",
      "Unlimited revisions till delivery",
      "Cart, checkout & order emails",
      "Product SEO & fast loading",
      "Shipping & tax configuration",
      "2 months free support",
    ],
    featured: false,
  },
];

const checklist = [
  "Conversion-focused layouts & CTAs",
  "SEO-friendly structure and content",
  "Guaranteed fast, secure, mobile-first build",
  "Unlimited revisions till delivery",
];

const WebDesign = () => (
  <div>
    <SEO
      title="Website Design Company in Coimbatore | Web Design Packages"
      description="Looking for a reliable web design company in Coimbatore? Zyra Digitals delivers custom web design, WordPress development services, ecommerce storefronts, and SaaS builds across Tamil Nadu and India."
      keywords="website design company in coimbatore, web design company in coimbatore, best web design company in coimbatore, best web development company in coimbatore, website designers in coimbatore, website developers in coimbatore, web design and development company, website design packages, website development packages, custom web design, web design company in tamilnadu, website designers india, ecommerce web development company, wordpress web design company"
      canonical="/web-design"
      breadcrumbs={[{ name: "Web Design", path: "/web-design" }]}
      schema={[
        serviceSchema({
          name: "Website Design & Development",
          description:
            "Custom website design and development packages for businesses in Coimbatore, Tamil Nadu and across India, covering portfolio, corporate, WordPress, e-commerce, SaaS MVP and landing page websites.",
          serviceType: "Website design and development",
          path: "/web-design",
        }),
        faqSchema(serviceFaqs),
      ]}
    />
    <PageBanner
      image={PAGE_BANNERS.website}
      title={<span className="sm:whitespace-nowrap">Website Design Company in Coimbatore</span>}
      subtitle="Custom business, WordPress, e-commerce, SaaS and landing page websites - engineered by Coimbatore website designers for brands across Tamil Nadu and India."
      badge="Web Design & Development"
    />

    {/* Website types */}
    <section className="bg-blue-50/80 py-16 sm:py-20">
      <div className="container mx-auto px-6">
        <FadeInView>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">Website Types We Build</p>
            <h2 className="mb-4 text-foreground">What kind of website do you need?</h2>
            <p className="text-muted">Pick the closest match, or tell us your goals and we'll recommend the right one.</p>
          </div>
        </FadeInView>

        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {websiteTypes.map((t, i) => (
            <FadeInView key={t.title} delay={i * 0.07}>
              <div className="flex h-full flex-col rounded-2xl bg-card p-6 shadow-medical ring-1 ring-primary/10 transition-shadow hover:shadow-medical-lg">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <t.icon size={21} className="text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{t.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted">{t.desc}</p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>

    {/* Packages */}
    <section className="bg-white py-16 sm:py-20">
      <div className="container mx-auto px-6">
        <FadeInView>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">Website Packages</p>
            <h2 className="mb-4 text-foreground">Three packages built for different business stages</h2>
            <p className="text-muted">
              All website packages include unlimited revisions till delivery, mobile-first responsiveness, and full ownership handover.
            </p>
          </div>
        </FadeInView>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <FadeInView key={pkg.name} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-2xl p-6 sm:p-7 ${
                  pkg.featured
                    ? "bg-primary text-white shadow-lg ring-2 ring-primary"
                    : "bg-card shadow-medical ring-1 ring-primary/10"
                }`}
              >
                {pkg.featured && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    <Star size={12} /> Most Popular
                  </span>
                )}

                <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${pkg.featured ? "text-white/70" : "text-primary"}`}>
                  {pkg.name}
                </p>
                <h3 className={`mt-1 text-xl font-bold ${pkg.featured ? "text-white" : "text-foreground"}`}>{pkg.tag}</h3>
                <p className={`mt-2 text-sm border-b pb-5 ${pkg.featured ? "border-white/20 text-white/80" : "border-border text-muted"}`}>{pkg.summary}</p>

                <ul className="mt-5 flex-1 space-y-3">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex gap-2.5 text-sm ${pkg.featured ? "text-white/90" : "text-muted"}`}>
                      <Check size={16} className={`mt-0.5 shrink-0 ${pkg.featured ? "text-white" : "text-primary"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#get-quote"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold transition-all duration-200 ${
                    pkg.featured
                      ? "bg-white text-primary hover:bg-white/90"
                      : "bg-primary text-primary-foreground hover:brightness-110"
                  }`}
                >
                  Get This Package <ArrowRight size={16} />
                </a>
              </div>
            </FadeInView>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted">
          Looking for custom web development packages, a Shopify or custom ecommerce store,{" "}
          <Link to="/wordpress-website-design" className="font-medium text-primary hover:underline">
            WordPress development services
          </Link>
          , or an{" "}
          <Link to="/mvp-development" className="font-medium text-primary hover:underline">
            MVP SaaS product build
          </Link>
          ?{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            Talk to us
          </Link>{" "}
          for a tailored quote.
        </p>
      </div>
    </section>

    {/* How It Works / Process Section */}
    <section className="bg-slate-50 border-y border-slate-200/80 py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        <FadeInView>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              Our 4-Step Process
            </p>
            <h2 className="mb-4 text-foreground">How We Build Your High-Converting Website</h2>
            <p className="text-muted text-base leading-relaxed">
              From our kickoff conversation to launch and rankings, our process is fast, transparent, and focused on delivering real client enquiries.
            </p>
          </div>
        </FadeInView>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Discovery & Strategy",
              desc: "We analyze your target market, competitors, and keywords to plan page hierarchy, conversion funnels, and wireframes.",
            },
            {
              step: "02",
              title: "Design & Copywriting",
              desc: "We craft custom, modern UI layouts with punchy, high-intent headlines that speak directly to your ideal buyers.",
            },
            {
              step: "03",
              title: "Fast Mobile Build",
              desc: "Engineered with clean modern code for sub-second load times, 100/100 Core Web Vitals, and responsive perfection on all screens.",
            },
            {
              step: "04",
              title: "SEO & Launch",
              desc: "We configure schema markup, submit XML sitemaps to Google Search Console, test lead forms, and launch your site live.",
            },
          ].map((item, idx) => (
            <FadeInView key={item.step} delay={idx * 0.1}>
              <div className="relative flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="mb-3 inline-block font-mono text-2xl font-black text-primary/80">
                  {item.step}
                </span>
                <h3 className="mb-2 text-base font-bold text-foreground sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted flex-1">
                  {item.desc}
                </p>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>

    {/* Featured Projects Showcase */}
    <section className="bg-blue-50/80 py-16 sm:py-20">
      <div className="container mx-auto px-5 sm:px-6">
        <FadeInView>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-sm">
              Selected Works
            </p>
            <h2 className="mb-4 text-foreground">Explore Our Selected Works &amp; Websites</h2>
            <p className="text-muted">
              Live websites designed and engineered by Zyra Digitals. Click any case study to explore full page mockups, search rankings, and conversion analytics.
            </p>
          </div>
        </FadeInView>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {PROJECTS.slice(0, 3).map((project) => (
            <FadeInView key={project.slug}>
              <ProjectCard project={project} showFeatures />
            </FadeInView>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/our-work"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-white px-7 py-3.5 font-semibold text-primary transition-all duration-200 hover:bg-primary/5 active:scale-95 shadow-sm"
          >
            View All Website Projects <ArrowRight size={18} />
          </Link>
          <Link
            to="/blogs/website-design-company-coimbatore-guide"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:text-primary transition-colors shadow-sm"
          >
            Why Sites Get Zero Calls
          </Link>
          <Link
            to="/blogs/website-design-cost-coimbatore-2026"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:text-primary transition-colors shadow-sm"
          >
            Website Cost Guide
          </Link>
        </div>
      </div>
    </section>

    <HomeFAQ serviceFaqs={true} />

    {/* Lead generation form */}
    <LeadForm
      title="Get Your Free Website Quote"
      subtitle="Tell us about your business and we'll send a free website audit plus a custom proposal - guaranteed within 1 hour."
      buttonText="Request My Free Quote"
      defaultService="Website Design"
    />

    <CTASection subtitle="Ready for a website that brings you more enquiries and confirmed bookings? Get your free quote today." />
  </div>
);

export default WebDesign;
