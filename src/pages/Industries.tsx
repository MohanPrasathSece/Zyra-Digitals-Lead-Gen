import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import FadeInView from "@/components/FadeInView";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import { INDUSTRIES } from "@/lib/site";
import { getIndustryIcon } from "@/lib/industryIcons";
import { getIndustryImage } from "@/lib/industryImages";
import { PAGE_BANNERS } from "@/lib/banners";

const Industries = () => (
  <div>
    <SEO
      title="Industries We Serve - Web Design & SEO for Your Business"
      description="Zyra Digitals builds high-converting websites and SEO for dental clinics, interior designers, real estate, solar companies, restaurants, schools and more."
      keywords="web design for dental clinics, website design for interior designers, real estate website design, solar company website, restaurant website design, school website design, industry web design, SEO by industry, lead generation websites"
      canonical="/industries"
      breadcrumbs={[{ name: "Industries", path: "/industries" }]}
    />
    <PageBanner
      image={PAGE_BANNERS.website}
      title="Industries We Serve"
      subtitle="We specialise in helping businesses in these industries turn their websites into reliable, lead-generating machines."
      badge="Industries"
    />

    <section className="py-20 bg-slate-50/60">
      <div className="container mx-auto px-6">
        <FadeInView>
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-foreground mb-4">Built for your industry</h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Every industry is different. Choose your sector below to explore tailored website architecture, conversion strategies, and SEO solutions built specifically for how your customers search and enquire.
            </p>
          </div>
        </FadeInView>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {INDUSTRIES.map((industry, i) => {
            const Icon = getIndustryIcon(industry.slug);
            const media = getIndustryImage(industry.slug);
            return (
              <FadeInView key={industry.slug} delay={(i % 3) * 0.08}>
                <Link
                  to={`/industries/${industry.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={media.url}
                      alt={media.alt}
                      loading={i < 3 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-primary shadow-md ring-1 ring-slate-900/5">
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <h3 className="font-semibold text-foreground text-xl mb-1.5 group-hover:text-primary transition-colors">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-3">{industry.tagline}</p>
                    <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                      {industry.description}
                    </p>
                    <ul className="space-y-1.5 mb-6 pt-4 border-t border-slate-100">
                      {industry.offerings.slice(0, 3).map((offering) => (
                        <li key={offering} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                          <span>{offering}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-2 text-sm text-primary font-semibold group-hover:gap-3 transition-all">
                      Explore {industry.name} <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>

    {/* Lead generation form */}
    <LeadForm
      title="Let's Grow Your Business"
      subtitle="Tell us which industry you're in and what you need. We'll send a free audit and a proposal built to bring you more enquiries - reply guaranteed within 1 hour."
      buttonText="Request My Free Quote"
      badge="Free Proposal"
    />

    <CTASection
      title="Don't see your industry?"
      subtitle="We work with businesses of all kinds. Get in touch and let's talk about what's possible for you."
      buttonText="Get a Free Quote"
      to="/contact"
    />
  </div>
);

export default Industries;
