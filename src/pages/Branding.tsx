import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ExternalLink, FileText, Palette, ShieldCheck, Smartphone, X } from "lucide-react";
import FadeInView from "@/components/FadeInView";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";
import HomeFAQ from "@/components/HomeFAQ";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { PAGE_BANNERS } from "@/lib/banners";

import careerUpgrade1 from "@/assets/branding_works/career-upgrade-1.webp";
import careerUpgrade2 from "@/assets/branding_works/career-upgrade-2.webp";
import happyDental1 from "@/assets/branding_works/happy-dental-1.webp";
import happyDental2 from "@/assets/branding_works/happy-dental-2.webp";
import skrMetal1 from "@/assets/branding_works/skr-metal-1.webp";
import skrMetal2 from "@/assets/branding_works/skr-metal-2.webp";

type BrandingWorkItem = {
  id: string;
  brand: string;
  industry: string;
  location: string;
  summary: string;
  deliverables: string[];
  caseStudyTo: string;
  images: [
    { src: string; caption: string; alt: string },
    { src: string; caption: string; alt: string },
  ];
};

const brandingWorks: BrandingWorkItem[] = [
  {
    id: "career-upgrade",
    brand: "Career Upgrade Online Dental Nursing School",
    industry: "Dental Education & Training",
    location: "London, UK",
    summary:
      "Academic crest identity blending a graduation mortarboard and vibrant green molar emblem across printed admissions prospectuses, student ID badges, and campus welcome merchandise.",
    deliverables: ["Crest Logo System", "Admissions Stationery", "Student Welcome Kit"],
    caseStudyTo: "/our-work/career-upgrade-dental-nursing-school",
    images: [
      {
        src: careerUpgrade1,
        caption: "Admissions Prospectus Folder, Student Lanyard & Business Cards",
        alt: "Career Upgrade Online Dental Nursing School prospectus folder, student ID badge, and business cards",
      },
      {
        src: careerUpgrade2,
        caption: "Campus Tote Bag, Flask, Notebook & Welcome Kit Merchandise",
        alt: "Career Upgrade branded student tote bag, bottle, mug, desk calendar, notebook, pouch, and badge",
      },
    ],
  },
  {
    id: "happy-dental-agency",
    brand: "Happy Dental Agency",
    industry: "Dental Recruitment & Placement",
    location: "London, UK",
    summary:
      "Clean clinical blue seal system uniting a crowned molar mark, printed Dental Nursing Careers brochures, staff ID lanyards, and branded agency merchandise.",
    deliverables: ["Circular Brand Seal", "Brochure & Print Suite", "Branded Merch Kit"],
    caseStudyTo: "/our-work/happy-dental-agency",
    images: [
      {
        src: happyDental1,
        caption: "Recruitment Brochure, Hardcover Folder & Staff ID Lanyard",
        alt: "Happy Dental Agency careers brochure, hardcover folder, lanyard badge, and business cards",
      },
      {
        src: happyDental2,
        caption: "Client Ambassador Tote, Drinkware, Calendar & Accessories",
        alt: "Happy Dental Agency branded tote bag, bottle, mug, calendar, notebook, keyring, and lanyard",
      },
    ],
  },
  {
    id: "skr-metal-suppliers",
    brand: "SKR Metal Suppliers",
    industry: "Industrial Manufacturing & Supply",
    location: "Coimbatore, Tamil Nadu",
    summary:
      "Heavy-duty navy and silver industrial emblem engineered for safety workwear, hard hats, corrugated shipping cartons, packing tape, and executive corporate gifting.",
    deliverables: ["Industrial Emblem", "Packaging & Workwear", "Corporate Gifting"],
    caseStudyTo: "/our-work/skr-metal-suppliers",
    images: [
      {
        src: skrMetal1,
        caption: "Safety Workwear Shirt, Hard Hat, Packaging Box & Tape System",
        alt: "SKR Metal Suppliers Coimbatore embroidered work shirt, hard hat, product carton, and packaging tape",
      },
      {
        src: skrMetal2,
        caption: "Executive Gift Tote, Steel Mug, Acrylic Award & Card Case",
        alt: "SKR Metal Suppliers branded tote bag, insulated mug, acrylic plaque, metal card holder, and notebook",
      },
    ],
  },
];

const highlightCards = [
  {
    icon: Palette,
    title: "100% Original Concepts",
    desc: "Every logo is custom-drawn for your business. We never use templates, clip-art or AI shortcuts.",
  },
  {
    icon: FileText,
    title: "Full Vector Source Files",
    desc: "Receive SVG, AI, EPS, PDF, and high-res PNG formats ready for embroidery, signboards, print and web.",
  },
  {
    icon: ShieldCheck,
    title: "100% Commercial Rights",
    desc: "You own all copyright and intellectual property outright from day one with written transfer.",
  },
  {
    icon: Smartphone,
    title: "Social & Digital Ready",
    desc: "Optimized avatars, WhatsApp display pictures, website favicons, and social headers included.",
  },
];

const brandingPackages = [
  {
    name: "Starter",
    tag: "Essential Logo",
    summary: "For startups, clinics, and new solo businesses",
    features: [
      "2 Unique, original logo concepts",
      "Essential brand colour palette",
      "Typography & font pairing guide",
      "High-res PNG, JPG & transparent formats",
      "WhatsApp & social profile avatar sizes",
      "Full commercial ownership & rights",
      "Delivered within 3–4 business days",
    ],
    cta: "Choose Starter",
    featured: false,
  },
  {
    name: "Growth",
    tag: "Brand Identity",
    summary: "Complete visual identity for growing businesses",
    features: [
      "4 Custom logo design concepts",
      "Comprehensive Brand Style Guide (PDF)",
      "Vector source files (AI, SVG, EPS, PDF)",
      "Business card & letterhead print designs",
      "Social media kit (Banners + Post templates)",
      "Favicon, web app icon & watermark formats",
      "3 rounds of dedicated refinements",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    name: "Complete Suite",
    tag: "Full Brand System",
    summary: "Full corporate branding & marketing suite",
    features: [
      "Unlimited custom logo concepts & revisions",
      "Complete brand typography & iconography system",
      "Corporate stationery suite (Card, Letterhead, Envelope, Invoice)",
      "Social media templates & ad creative kit",
      "3D signage, uniform & merchandise mockups",
      "Dedicated senior brand designer",
      "Priority turnaround & lifetime asset storage",
    ],
    cta: "Choose Complete",
    featured: false,
  },
];

const brandingFaqs = [
  {
    q: "What files do I receive after the branding project is complete?",
    a: "You receive industry-standard vector source files (AI, EPS, SVG, and print-ready PDF) along with web-optimized high-resolution PNGs (with transparent backgrounds) and JPGs in multiple color variations (full color, all-white, all-black, and horizontal/stacked lockups).",
  },
  {
    q: "Do I own 100% of the copyright for my logo and branding?",
    a: "Yes. Once the final milestone is completed and files are handed over, 100% intellectual property and commercial copyright belongs entirely to you.",
  },
  {
    q: "How long does a branding project take?",
    a: "Starter packages typically take 3 to 4 business days. The Growth Brand Identity package takes 5 to 7 days, and the Complete Suite takes 7 to 10 days, allowing sufficient time for concept refinement and guideline compilation.",
  },
  {
    q: "Can you design matching business cards and stationery?",
    a: "Yes! Our Growth and Complete Suite packages include print-ready business cards, letterheads, invoice templates, and social media branding kits formatted for instant commercial printing.",
  },
];

const Branding = () => {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div>
      <SEO
        title="Branding Agency & Logo Design Company in Coimbatore | Zyra Digitals"
        description="Coimbatore branding company and logo design agency crafting custom logos, packaging systems, and corporate brand identities for Career Upgrade, Happy Dental Agency & SKR Metal Suppliers."
        keywords="branding agency in coimbatore, branding company in coimbatore, logo design coimbatore, logo design company in coimbatore, logo designers in coimbatore, graphic design company in coimbatore, graphic designer in coimbatore, branding agency services, design companies in coimbatore, corporate branding india"
        canonical="/branding"
        breadcrumbs={[{ name: "Branding", path: "/branding" }]}
        schema={[
          serviceSchema({
            name: "Branding & Logo Design",
            description:
              "Branding agency services and custom logo design in Coimbatore and across India, including vector logos, brand guidelines, packaging systems, stationery, and social media kits.",
            serviceType: "Brand Identity Design",
            path: "/branding",
          }),
          faqSchema(brandingFaqs),
        ]}
      />

      <PageBanner
        image={PAGE_BANNERS.website}
        title="Branding & Logo Design Built for Recognition"
        subtitle="Stand out with a distinct, memorable visual identity. Explore our recent brand systems and structured identity packages."
        badge="Branding & Identity"
      />

      {/* Feature highlights strip */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-14 text-white">
        <div className="container mx-auto px-6">
          <FadeInView>
            <div className="mx-auto max-w-3xl text-center mb-10">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                Identity Engineered For Growth
              </p>
              <h2 className="text-white text-2xl sm:text-3xl font-extrabold">
                Branding that makes your business look established
              </h2>
            </div>
          </FadeInView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlightCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <FadeInView key={card.title} delay={i * 0.08} className="h-full">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm h-full flex flex-col">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{card.desc}</p>
                  </div>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Branding Works Portfolio (3 projects, 2 images each) */}
      <section id="branding-work" className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
          <FadeInView>
            <div className="mx-auto max-w-3xl text-center mb-14">
              <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                Branding Portfolio
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-extrabold mb-4">
                Recent Brand Identity &amp; Collateral Work
              </h2>
              <p className="text-muted text-base max-w-2xl mx-auto">
                Real-world brand systems translated cleanly from logo geometry into print stationery, packaging, uniforms, and merchandise. Click any visual to inspect full-size details.
              </p>
            </div>
          </FadeInView>

          <div className="space-y-12">
            {brandingWorks.map((work, i) => (
              <FadeInView key={work.id} delay={i * 0.08}>
                <article className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 shadow-sm">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {work.industry}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200/80">
                          {work.location}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-foreground">
                        {work.brand}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
                        {work.summary}
                      </p>
                    </div>

                    <Link
                      to={work.caseStudyTo}
                      className="inline-flex items-center gap-1.5 self-start lg:self-end shrink-0 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-primary ring-1 ring-slate-200 hover:bg-primary hover:text-white transition-colors"
                    >
                      View website case study <ExternalLink size={14} />
                    </Link>
                  </div>

                  {/* Two visual collateral mockups per project */}
                  <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                    {work.images.map((img, idx) => (
                      <button
                        key={img.caption}
                        type="button"
                        onClick={() => setLightboxImage(img)}
                        className="group text-left overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading={i === 0 && idx === 0 ? "eager" : "lazy"}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="px-5 py-3.5 flex items-center justify-between gap-3 border-t border-slate-100">
                          <p className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-primary transition-colors">
                            {img.caption}
                          </p>
                          <span className="text-[11px] font-semibold text-primary shrink-0">
                            0{idx + 1}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200/70">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
                      Deliverables:
                    </span>
                    {work.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/80 p-2 text-white hover:bg-slate-900 transition-colors"
            >
              <X size={18} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[80vh] object-contain bg-slate-100"
            />
            <div className="px-5 py-3.5 bg-white border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-800">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Branding packages section */}
      <section id="packages" className="py-16 sm:py-24 bg-slate-50/70">
        <div className="container mx-auto px-5 sm:px-6">
          <FadeInView>
            <div className="mx-auto max-w-3xl text-center mb-14">
              <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                Branding Packages
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-extrabold mb-4">
                Choose your branding package
              </h2>
              <p className="text-muted text-base max-w-2xl mx-auto">
                Clear deliverables with no hidden charges. Every package includes original concepts and full commercial copyright.
              </p>
            </div>
          </FadeInView>

          <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto items-stretch">
            {brandingPackages.map((pkg, i) => (
              <FadeInView key={pkg.name} delay={i * 0.1} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                    pkg.featured
                      ? "bg-white ring-2 ring-primary shadow-2xl shadow-primary/10 -translate-y-1 sm:-translate-y-2"
                      : "bg-white ring-1 ring-slate-200/90 shadow-md hover:shadow-xl hover:-translate-y-1"
                  }`}
                >
                  {pkg.featured && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                      Most Popular Choice
                    </span>
                  )}

                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                      {pkg.tag}
                    </p>
                    <h3 className="text-2xl font-black text-slate-900">{pkg.name}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 min-h-[38px] leading-relaxed">
                      {pkg.summary}
                    </p>
                  </div>

                  <div className="mb-6 pb-5 border-b border-slate-100">
                    <p className="text-xs font-semibold text-emerald-600">
                      ✓ Full copyright ownership included
                    </p>
                  </div>

                  <ul className="mb-8 space-y-3 text-xs sm:text-sm flex-1">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-slate-700">
                        <Check size={16} className="text-primary shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#get-quote"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 px-5 text-sm font-bold transition-all duration-200 ${
                      pkg.featured
                        ? "bg-primary text-white shadow-lg shadow-primary/25 hover:brightness-110 active:scale-95"
                        : "bg-slate-100 text-slate-900 hover:bg-primary hover:text-white active:scale-95"
                    }`}
                  >
                    {pkg.cta} <ArrowRight size={16} />
                  </a>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-5 sm:px-6">
          <FadeInView>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">
                How We Work
              </span>
              <h2 className="text-foreground text-2xl sm:text-3xl font-extrabold mb-3">
                Simple 4-step branding process
              </h2>
              <p className="text-muted text-sm sm:text-base">
                Clear stages, constant communication, and guaranteed turnaround.
              </p>
            </div>
          </FadeInView>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Discovery & Brief",
                desc: "We discuss your target audience, industry positioning, aesthetics and color preferences.",
              },
              {
                step: "02",
                title: "Concept Creation",
                desc: "We handcraft original logo concepts with distinct typographic and symbolic directions.",
              },
              {
                step: "03",
                title: "Review & Refinement",
                desc: "You choose your preferred concept and we refine typography, proportions and color lockups.",
              },
              {
                step: "04",
                title: "Asset Delivery",
                desc: "Complete delivery of vector source files, style guides, social kits and ownership documentation.",
              },
            ].map((item, i) => (
              <FadeInView key={item.step} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200/80 bg-slate-50/50 p-6 shadow-xs">
                  <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      {/* Lead form with defaultService set to Branding */}
      <LeadForm
        defaultService="Branding & Logo Design"
        title="Get Your Free Branding Quote"
        subtitle="Tell us about your brand vision and we'll reply within 1 hour with a customized proposal and package recommendation."
        badge="Branding Quote"
        buttonText="Request Branding Proposal"
      />

      <HomeFAQ items={brandingFaqs} heading="Branding & Logo Design - Frequently Asked Questions" />

      <div className="bg-slate-50/70 py-8 border-t border-slate-200/70">
        <div className="container mx-auto px-5 sm:px-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold">
          <span className="text-slate-500 uppercase tracking-wider mr-1">Helpful Guides:</span>
          <Link
            to="/blogs/branding-agency-coimbatore-guide"
            className="rounded-lg bg-white px-3.5 py-2 text-primary ring-1 ring-primary/20 hover:bg-blue-50 transition-colors"
          >
            Fixing Inconsistent Branding &amp; Trust
          </Link>
          <Link
            to="/blogs/logo-design-coimbatore-business-guide"
            className="rounded-lg bg-white px-3.5 py-2 text-slate-700 ring-1 ring-slate-200 hover:text-primary transition-colors"
          >
            Why Cheap App Logos Break in Print
          </Link>
          <Link
            to="/logo-design"
            className="rounded-lg bg-white px-3.5 py-2 text-slate-700 ring-1 ring-slate-200 hover:text-primary transition-colors"
          >
            Logo Design Packages
          </Link>
        </div>
      </div>

      <CTASection
        title="Ready to build a memorable brand identity?"
        subtitle="Talk directly with our branding specialists. Free consultation and guaranteed 1-hour proposal."
        buttonText="Schedule a Consultation"
        to="/contact"
      />
    </div>
  );
};

export default Branding;
