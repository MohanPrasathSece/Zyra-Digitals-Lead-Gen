export type IndustryDetailData = {
  seoTitle: string;
  seoDescription: string;
  overviewParagraphs: string[];
  challengesTitle: string;
  challenges: { title: string; detail: string }[];
  recommendedServices: { to: string; label: string; note: string }[];
  relatedProjectSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_DETAILS: Record<string, IndustryDetailData> = {
  "dental-clinics": {
    seoTitle: "Web Design & SEO for Dental Clinics | Patient-Focused Websites",
    seoDescription:
      "Custom websites and local SEO for dental clinics. Showcase root canal, implant and cosmetic treatments clearly, capture online appointment bookings and rank on Google Maps.",
    overviewParagraphs: [
      "When a patient searches for a dentist or endodontist nearby, they compare two things within seconds: whether the clinic looks trustworthy and how easy it is to book an appointment. Generic brochure sites hide treatments inside PDFs or force callers to wait on hold.",
      "We structure dental clinic websites around individual treatment pages (root canal therapy, implants, orthodontics, hygiene), clear clinician credentials, sterile clinic photography and friction-free mobile enquiry forms backed by LocalBusiness and FAQ structured data.",
    ],
    challengesTitle: "What prevents dental clinics from winning enquiries online",
    challenges: [
      {
        title: "All treatments squeezed onto one page",
        detail: "Dedicated pages for each specialist procedure help patients and Google match your clinic to high-intent local searches.",
      },
      {
        title: "Clinical anxiety without clear reassurance",
        detail: "Patients look for clinician qualifications, modern technology (such as 3D CBCT or microscope-assisted care) and transparent explanations before calling.",
      },
      {
        title: "Weak mobile booking flow",
        detail: "Over-complicated forms or buried phone numbers cost urgent emergency and hygiene bookings from mobile visitors.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Mobile-first patient journeys and appointment forms" },
      { to: "/local-seo", label: "Local SEO Services", note: "Rank for city and neighbourhood dental searches" },
      { to: "/google-business-profile-optimisation", label: "Google Business Profile Optimisation", note: "Strengthen Google Maps visibility and clinic trust" },
      { to: "/seo-content-writing", label: "SEO Content Writing", note: "Clear, patient-friendly treatment guides" },
    ],
    relatedProjectSlugs: ["precision-root-canal", "orchid-dental", "happy-dental-agency"],
    relatedBlogSlugs: ["dental-clinic-seo-google-search-2026", "rank-business-google-maps-coimbatore"],
    faqs: [
      {
        q: "Should each dental treatment have its own page?",
        a: "Yes. Separate pages for root canal therapy, dental implants, orthodontics and teeth whitening allow search engines to rank your clinic for specific patient searches and make it easier for patients to read about the exact procedure they need.",
      },
      {
        q: "Can patients request or book appointments from mobile?",
        a: "Yes. Every dental clinic website we build includes prominent click-to-call buttons, WhatsApp enquiry options and simple booking request forms tested across mobile screens.",
      },
      {
        q: "How do you help a dental clinic appear on Google Maps?",
        a: "We pair clean on-page location signals and medical schema markup on your website with accurate Google Business Profile categories, service listings and consistent clinic contact details.",
      },
    ],
  },
  "interior-designers": {
    seoTitle: "Web Design & SEO for Interior Designers | Portfolio Websites",
    seoDescription:
      "Image-led interior design websites built to showcase residential and commercial projects, load crisp photography fast and convert visitors into design consultation requests.",
    overviewParagraphs: [
      "Interior design clients judge capability visually before they ever fill out a contact form. Yet many studio websites suffer from heavy, unoptimised project photos that stall on mobile connections or hide the scope behind each space.",
      "We design fast, responsive portfolio websites that organise completed residences, offices and turnkey fit-outs into clear galleries with space type, materials, project scope and direct consultation booking.",
    ],
    challengesTitle: "Why interior design studios lose consultation leads",
    challenges: [
      {
        title: "Slow pages caused by heavy project photos",
        detail: "Uncompressed high-resolution renders hurt Core Web Vitals and cause mobile visitors to bounce before viewing your portfolio.",
      },
      {
        title: "Galleries without project context",
        detail: "Prospective clients want to know whether a project is residential, retail or corporate, and how your studio managed design and execution.",
      },
      {
        title: "No local search targeting",
        detail: "Without dedicated city and service pages (modular kitchens, turnkey interiors, commercial spaces), studios miss homeowners actively comparing designers.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Custom portfolio grids and consultation capture" },
      { to: "/website-speed-optimisation", label: "Website Speed Optimisation", note: "Crisp WebP photography with fast mobile loading" },
      { to: "/local-seo", label: "Local SEO Services", note: "Target residential and commercial searches in your city" },
      { to: "/branding", label: "Branding & Logo Design", note: "Refined visual identity that matches your studio aesthetic" },
    ],
    relatedProjectSlugs: ["xivi", "filizat-metals", "orchid-dental"],
    relatedBlogSlugs: ["seo-for-interior-designers-2026", "generate-more-leads-business-website"],
    faqs: [
      {
        q: "How can we display high-resolution interior photos without slowing down the site?",
        a: "We convert project images to modern WebP format, size them properly for desktop and mobile viewports, and lazy-load offscreen gallery sections so the initial page loads quickly.",
      },
      {
        q: "Should we separate residential and commercial interior projects?",
        a: "Yes. Filtering or grouping your portfolio by residential, commercial and renovation work helps each prospect immediately find projects similar to theirs.",
      },
      {
        q: "What information helps convert interior design visitors into enquiries?",
        a: "Clear project walkthroughs, your step-by-step design process, cities served and a simple consultation form asking about property type and timeline.",
      },
    ],
  },
  "real-estate": {
    seoTitle: "Web Design & SEO for Real Estate | Property Lead Websites",
    seoDescription:
      "Fast, mobile-friendly websites for real estate developers, brokers and property consultants. Filterable listings, location SEO and direct buyer enquiry forms.",
    overviewParagraphs: [
      "Property buyers research neighbourhoods, floor plans, approvals and developer credibility online weeks before scheduling a site visit. Relying only on third-party property portals forces you to compete beside dozens of rival listings.",
      "We build independent real estate websites with structured property pages, clean location filtering, clear project specifications and direct callback or WhatsApp forms so buyers enquire with you directly.",
    ],
    challengesTitle: "Common gaps on real estate websites",
    challenges: [
      {
        title: "Over-dependence on third-party portals",
        detail: "Sending paid or social traffic to a generic portal gives away buyer attention instead of building your own brand asset.",
      },
      {
        title: "Hard-to-read brochures on mobile",
        detail: "Forcing buyers to download 40MB PDFs loses mobile traffic; structured web pages with key highlights perform far better.",
      },
      {
        title: "Missing locality SEO landing pages",
        detail: "Buyers search by micro-market and property type; structured location pages help Google index your developments accurately.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Filterable property listings and fast mobile pages" },
      { to: "/landing-page-design", label: "Landing Page Design", note: "Dedicated campaign pages for individual projects" },
      { to: "/local-seo", label: "Local SEO Services", note: "Visibility for locality and project searches" },
      { to: "/seo-content-writing", label: "SEO Content Writing", note: "Clear locality guides and project descriptions" },
    ],
    relatedProjectSlugs: ["the-investor-office", "the-asset-office", "kpj-advocates"],
    relatedBlogSlugs: ["real-estate-seo-leads-google-2026", "rank-business-google-maps-coimbatore"],
    faqs: [
      {
        q: "Can we showcase multiple ongoing and completed developments on one site?",
        a: "Yes. We structure dedicated project pages for each development alongside a filterable overview page so buyers can browse by status, location or property type.",
      },
      {
        q: "Are dedicated landing pages useful for new property launches?",
        a: "Yes. A focused landing page built around one project removes distractions and gives Google Ads or Meta Ads traffic a direct path to request floor plans or book a site visit.",
      },
      {
        q: "How do you handle property enquiries reliably?",
        a: "Forms deliver instant email notifications to your sales team alongside direct WhatsApp and click-to-call buttons for buyers who prefer immediate contact.",
      },
    ],
  },
  "solar-companies": {
    seoTitle: "Web Design & SEO for Solar Companies | Solar Lead Generation",
    seoDescription:
      "Lead-generating websites and SEO for residential, commercial and industrial solar installers. Clear subsidy guidance, ROI context and fast quote request flows.",
    overviewParagraphs: [
      "Homeowners and factory managers comparing solar installers want clarity on system types (on-grid, off-grid, hybrid), rooftop space requirements, warranties and payback timelines before inviting a site survey.",
      "We design solar company websites that explain technical options in plain language, present past residential and commercial installations cleanly, and guide visitors toward requesting a rooftop assessment.",
    ],
    challengesTitle: "What slows down solar installation enquiries",
    challenges: [
      {
        title: "Technical jargon without buyer context",
        detail: "Explaining kW sizing, net metering and maintenance clearly builds confidence with first-time residential and commercial buyers.",
      },
      {
        title: "No separation between residential and commercial solar",
        detail: "Industrial C&I buyers and homeowners have very different questions and need dedicated service pages.",
      },
      {
        title: "Missing regional service-area coverage",
        detail: "Buyers search for solar companies in their district; clear service-area pages and Google Business Profile signals capture local demand.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Clear residential and industrial solar service pages" },
      { to: "/landing-page-design", label: "Landing Page Design", note: "Focused rooftop survey and quote campaigns" },
      { to: "/local-seo", label: "Local SEO Services", note: "Capture regional solar installer searches" },
      { to: "/website-redesign", label: "Website Redesign", note: "Modernise outdated installer sites for mobile users" },
    ],
    relatedProjectSlugs: ["filizat-metals", "skr-metal-suppliers", "apex-revops"],
    relatedBlogSlugs: ["solar-company-lead-generation-online-2026", "generate-more-leads-business-website"],
    faqs: [
      {
        q: "Should residential and commercial solar services be on separate pages?",
        a: "Yes. Homeowners typically look for subsidy details and rooftop sizing, while factories and commercial buildings care about load profiles, payback and AMC support.",
      },
      {
        q: "Can we include an enquiry form tailored for rooftop site surveys?",
        a: "Yes. We can capture key qualifying fields such as property type, monthly electricity bill range and city so your sales engineers follow up prepared.",
      },
      {
        q: "Does local SEO work for solar installers serving multiple districts?",
        a: "Yes, when each location or service area has genuine local proof, installation details and clear contact coverage rather than copy-pasted text.",
      },
    ],
  },
  restaurants: {
    seoTitle: "Web Design & Local SEO for Restaurants & Cafes",
    seoDescription:
      "Fast, mobile-first websites for restaurants, cafes and bakeries with interactive web menus, table reservation requests, location details and Google Maps SEO.",
    overviewParagraphs: [
      "Hungry diners searching on a phone rarely wait for a slow website or pinch-zoom through an unreadable PDF menu. They check your dishes, ambience photos, opening hours, parking or location, and look for an immediate button to call or reserve a table.",
      "We build restaurant and cafe websites with fast mobile web menus, clear dietary and category sections, direct table reservation or catering enquiry forms, and structured local SEO that strengthens your visibility on Google Maps.",
    ],
    challengesTitle: "Why restaurant and cafe websites miss walk-ins and bookings",
    challenges: [
      {
        title: "Menu locked inside large PDF files",
        detail: "Search engines cannot easily surface dishes trapped inside image PDFs, and guests on mobile data abandon slow downloads.",
      },
      {
        title: "Relying solely on delivery apps",
        detail: "Aggregator platforms take commissions and hide your brand; your own website lets guests book tables, enquire about group dining and order directly.",
      },
      {
        title: "Inaccurate hours, location and map links",
        detail: "Missing schema markup and inconsistent hours between your website and Google Business Profile reduce local pack trust.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Mobile-friendly web menus, galleries and reservation flows" },
      { to: "/google-business-profile-optimisation", label: "Google Business Profile Optimisation", note: "Accurate categories, menus, hours and Maps visibility" },
      { to: "/local-seo", label: "Local SEO Services", note: "Get found for neighbourhood cuisine and cafe searches" },
      { to: "/logo-design", label: "Logo Design", note: "Memorable brand identity for signage, menus and packaging" },
    ],
    relatedProjectSlugs: ["achyutam-organics", "amzcoz", "orchid-dental"],
    relatedBlogSlugs: ["local-seo-coimbatore-2026", "website-design-cost-coimbatore-2026"],
    faqs: [
      {
        q: "Why is an HTML web menu better than uploading a PDF menu?",
        a: "An HTML menu loads quickly on mobile phones without zooming, updates cleanly for specials, and allows Google to understand your dishes and cuisine for local search.",
      },
      {
        q: "Can guests book a table or enquire about private events directly?",
        a: "Yes. We can add table reservation request forms, one-tap phone and WhatsApp links, and dedicated pages for catering or group bookings.",
      },
      {
        q: "How does a restaurant website help with Google Maps rankings?",
        a: "Linking a fast, mobile-friendly website with matching business name, address, phone number and menu details reinforces relevance signals in your Google Business Profile.",
      },
    ],
  },
  "salons-spas": {
    seoTitle: "Web Design & Local SEO for Salons, Spas & Wellness Studios",
    seoDescription:
      "Clean, welcoming websites for hair salons, skin studios and spas featuring structured service menus, portfolio galleries, online booking flows and local SEO.",
    overviewParagraphs: [
      "Clients choosing a salon or spa look for atmosphere, hygiene, specialist experience and a transparent overview of treatments before booking. A cluttered social feed alone makes it hard to browse services or compare bridal and grooming packages.",
      "We create calm, editorial websites that organise hair, skin, spa and bridal treatments clearly, showcase real work galleries and connect visitors directly to appointment booking or WhatsApp.",
    ],
    challengesTitle: "What salon and spa clients check before booking",
    challenges: [
      {
        title: "Unclear service categories",
        detail: "Grouping hair, skin, grooming and bridal services cleanly helps visitors find the exact treatment they want without messaging to ask.",
      },
      {
        title: "Weak mobile experience for walk-in and same-day searches",
        detail: "Most salon searches happen on phones; clear directions, parking info and instant booking links turn nearby searches into appointments.",
      },
      {
        title: "Under-optimised local visibility",
        detail: "Pairing service pages with local SEO and Google Business Profile accuracy helps studios stand out in competitive neighbourhoods.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Treatment menus, lookbooks and appointment booking" },
      { to: "/local-seo", label: "Local SEO Services", note: "Appear for local salon, spa and bridal searches" },
      { to: "/google-business-profile-optimisation", label: "Google Business Profile Optimisation", note: "Drive map directions, calls and bookings" },
      { to: "/branding", label: "Branding & Logo Design", note: "Cohesive identity across interiors, cards and social kits" },
    ],
    relatedProjectSlugs: ["phoenix-mediclinic", "xivi", "orchid-dental"],
    relatedBlogSlugs: ["local-seo-coimbatore-2026", "website-design-cost-coimbatore-2026"],
    faqs: [
      {
        q: "Can our website link to an existing salon booking tool or Calendly?",
        a: "Yes. We can integrate your preferred appointment calendar or build a tailored booking enquiry form synced with WhatsApp and email alerts.",
      },
      {
        q: "Should bridal or signature packages have dedicated sections?",
        a: "Yes. Highlighting bridal, grooming or seasonal wellness services on dedicated sections makes them easier to share and easier for search engines to index.",
      },
      {
        q: "Can you help update our visual branding along with the website?",
        a: "Yes. Our branding and logo design service aligns your typography, colour palette and social media assets with your new website.",
      },
    ],
  },
  schools: {
    seoTitle: "Web Design & SEO for Schools, Colleges & Coaching Institutes",
    seoDescription:
      "Trustworthy educational websites for schools, academies and training institutes with course pages, faculty profiles, admissions enquiries and SEO.",
    overviewParagraphs: [
      "Parents evaluating a school and students comparing coaching or vocational academies carefully verify curriculum structure, accreditation, faculty credentials, campus facilities and placement or exam support.",
      "We structure education websites so prospective students and parents find course details, batch timings, downloadable prospectuses and admission enquiry forms in seconds—without getting lost in outdated portals.",
    ],
    challengesTitle: "Where educational institute websites lose admission enquiries",
    challenges: [
      {
        title: "Hard-to-navigate course details",
        detail: "When eligibility, syllabus highlights and duration are buried, prospective learners move on to clearer competitors.",
      },
      {
        title: "Outdated mobile layouts during admission season",
        detail: "Parents browse on mobile devices; broken tables or tiny text hurt trust immediately.",
      },
      {
        title: "Missing course and FAQ structured data",
        detail: "Clear headings and FAQ sections help both Google and AI search engines answer parent questions accurately.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Structured course directories and admissions forms" },
      { to: "/seo", label: "SEO Services", note: "Rank for course, certification and city admission searches" },
      { to: "/seo-content-writing", label: "SEO Content Writing", note: "Clear curriculum guides and student FAQ pages" },
      { to: "/website-redesign", label: "Website Redesign", note: "Modernise legacy school or institute websites" },
    ],
    relatedProjectSlugs: ["career-upgrade-dental-nursing-school", "chakrabyte-security", "happy-dental-agency"],
    relatedBlogSlugs: ["seo-vs-aeo-vs-geo-2026", "local-seo-coimbatore-2026"],
    faqs: [
      {
        q: "Can each course or training programme have its own page?",
        a: "Yes. Separate course pages allow you to present syllabus outlines, learning formats, eligibility and an enquiry form specific to each programme.",
      },
      {
        q: "Can parents or students download a prospectus after submitting an enquiry?",
        a: "Yes. We can structure downloadable PDFs, prospectus links and admission callback forms cleanly without slowing down the site.",
      },
      {
        q: "Do you build websites for both offline campuses and online academies?",
        a: "Yes. We design websites for local schools and coaching centres as well as national or international online training academies.",
      },
    ],
  },
  boutiques: {
    seoTitle: "Web Design & E-Commerce SEO for Boutiques & Fashion Stores",
    seoDescription:
      "Shoppable websites and local SEO for fashion boutiques, jewellery brands and apparel stores. Showcase collections cleanly, drive store visits and capture direct online orders.",
    overviewParagraphs: [
      "Boutiques and independent fashion labels thrive on visual storytelling, fabric quality and curation. Relying solely on Instagram posts means older collections disappear down the feed, shoppers struggle to browse sizes or categories, and Google cannot index your catalogue.",
      "We design boutique and fashion websites with curated collection lookbooks, fast product pages, smooth mobile shopping or WhatsApp order flows, and store location SEO so shoppers discover you both online and in person.",
    ],
    challengesTitle: "Why fashion boutiques struggle to convert browsers on social media",
    challenges: [
      {
        title: "Customers endlessly messaging 'Details please' in DMs",
        detail: "Organised collection pages with clear descriptions, fabric notes, sizing guidance and direct order or WhatsApp links save staff hours every day.",
      },
      {
        title: "Heavy lookbook galleries lagging on mobile",
        detail: "Optimised WebP product photography keeps high-detail garment and jewellery shots sharp without slowing page load.",
      },
      {
        title: "Zero visibility on Google search",
        detail: "Without structured category pages and local SEO, shoppers searching for boutiques, bridal wear or silver jewellery in your city never find your store.",
      },
    ],
    recommendedServices: [
      { to: "/ecommerce-website-design", label: "Ecommerce Website Design", note: "Full online storefront with cart, checkout and category filters" },
      { to: "/web-design", label: "Website Design & Development", note: "Editorial lookbooks and store showcase websites" },
      { to: "/local-seo", label: "Local SEO Services", note: "Attract local shoppers searching for boutiques nearby" },
      { to: "/branding", label: "Branding & Logo Design", note: "Distinctive typography, labels and visual identity" },
    ],
    relatedProjectSlugs: ["xivi", "achyutam-organics", "e-com-elevate-solutions"],
    relatedBlogSlugs: ["website-design-cost-coimbatore-2026", "local-seo-coimbatore-2026"],
    faqs: [
      {
        q: "Can a boutique start with a showcase lookbook and add online checkout later?",
        a: "Yes. Many boutiques launch with curated collection galleries and one-tap WhatsApp enquiry buttons, then expand into full cart and payment gateway checkout as inventory scales.",
      },
      {
        q: "Will we be able to add new arrivals and update collections ourselves?",
        a: "Yes. For e-commerce and managed catalogues we provide an easy admin workflow and handover walkthrough so your team can upload seasonal launches independently.",
      },
      {
        q: "How can a boutique website bring walk-in footfall as well as online orders?",
        a: "By pairing your online collections with a clear store address, interactive map directions, opening hours and local SEO targeting shoppers in your city.",
      },
    ],
  },
  "hospitals-clinics": {
    seoTitle: "Web Design & SEO for Hospitals, Clinics & Specialist Practices",
    seoDescription:
      "Patient-first websites for multispeciality hospitals, pain clinics, dermatology centres and diagnostic practices. Clear department pages, doctor profiles and online booking.",
    overviewParagraphs: [
      "Patients researching medical care look for immediate clarity: which departments are available, which specialists consult there, what conditions are treated, and how quickly they can book an appointment or reach emergency reception.",
      "We build reassuring, accessible healthcare websites featuring structured speciality pages, clinician credentials, condition-specific guides, mobile-first appointment forms and accurate schema markup.",
    ],
    challengesTitle: "What makes hospital and clinic websites underperform",
    challenges: [
      {
        title: "Confusing navigation across multiple departments",
        detail: "Each medical speciality, procedure and clinic branch needs a clear landing page so patients find the right specialist without frustration.",
      },
      {
        title: "Missing doctor credentials and clinic trust signals",
        detail: "Patients verify qualifications, clinical experience and authentic clinic environment details before booking a consultation.",
      },
      {
        title: "Slow mobile load times for urgent searches",
        detail: "Lightweight, accessible layouts ensure clinic phone numbers, directions and appointment forms load immediately on cellular connections.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Department architecture, doctor profiles and patient booking flows" },
      { to: "/local-seo", label: "Local SEO Services", note: "Rank for neighbourhood clinic and specialist searches" },
      { to: "/google-business-profile-optimisation", label: "Google Business Profile Optimisation", note: "Accurate clinic locations, hours and medical categories" },
      { to: "/website-speed-optimisation", label: "Website Speed Optimisation", note: "Fast, accessible mobile performance for patients" },
    ],
    relatedProjectSlugs: ["nirvana-spine-pain-clinic", "phoenix-mediclinic", "orchid-dental"],
    relatedBlogSlugs: ["local-seo-coimbatore-2026", "seo-vs-aeo-vs-geo-2026"],
    faqs: [
      {
        q: "Can you structure separate pages for different medical departments and treatments?",
        a: "Yes. Dedicated department and condition pages help patients understand non-surgical and surgical care options while helping search engines match your clinic to specific searches.",
      },
      {
        q: "Can multiple doctors or clinic branches be displayed cleanly?",
        a: "Yes. We organise doctor profiles with qualifications, specialities and consultation timings alongside individual location pages for multi-branch practices.",
      },
      {
        q: "Do you prioritise accessibility on healthcare websites?",
        a: "Yes. Clear typography, readable contrast ratios, semantic headings and keyboard-friendly forms ensure all patients and carers can navigate comfortably.",
      },
    ],
  },
  "construction-companies": {
    seoTitle: "Web Design & SEO for Construction Companies & Contractors",
    seoDescription:
      "Credible B2B and residential websites for construction firms, civil contractors and industrial suppliers. Showcase completed builds, capabilities and RFQ forms.",
    overviewParagraphs: [
      "Property owners, architects and commercial procurement teams vetting a construction firm or material supplier look for proof of execution before requesting a tender or site visit. A missing or outdated website creates unnecessary doubt on high-value contracts.",
      "We build structured websites for contractors, civil engineers and industrial suppliers highlighting completed projects, technical specifications, safety and quality standards, and direct quote request forms.",
    ],
    challengesTitle: "Why construction and industrial firms lose serious RFQs",
    challenges: [
      {
        title: "Completed projects hidden offline",
        detail: "Structured project galleries showing project scope, location and progress photos immediately establish engineering credibility.",
      },
      {
        title: "No clear breakdown of residential vs commercial services",
        detail: "Turnkey construction, renovation, industrial shedding and raw material supply attract different buyers and deserve clear pages.",
      },
      {
        title: "Difficult contact paths for procurement teams",
        detail: "Dedicated RFQ forms, downloadable capability decks and direct WhatsApp/phone access shorten the gap from search to site visit.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Project galleries, service scopes and RFQ intake forms" },
      { to: "/seo", label: "SEO Services", note: "Visibility for commercial construction and contractor queries" },
      { to: "/local-seo", label: "Local SEO Services", note: "Capture regional building and industrial tenders" },
      { to: "/website-redesign", label: "Website Redesign", note: "Upgrade outdated contractor sites to modern standards" },
    ],
    relatedProjectSlugs: ["filizat-metals", "skr-metal-suppliers", "qualitech-connectronics"],
    relatedBlogSlugs: ["website-design-cost-coimbatore-2026", "local-seo-coimbatore-2026"],
    faqs: [
      {
        q: "How should construction companies showcase completed projects?",
        a: "Each project works best with clean site photography, project category (residential, commercial or industrial), location and a concise summary of deliverables.",
      },
      {
        q: "Can industrial suppliers showcase product specifications and bulk enquiry flows?",
        a: "Yes. We build structured product specification tables and bulk quotation request forms tailored for B2B buyers and procurement teams.",
      },
      {
        q: "How do you help contractors get found by local commercial clients?",
        a: "By pairing clear service-area content and technical capability pages with local SEO and an accurate Google Business Profile.",
      },
    ],
  },
  "travel-agencies": {
    seoTitle: "Web Design & SEO for Travel Agencies & Tour Operators",
    seoDescription:
      "Inspiring, fast-loading websites for travel agencies and tour operators featuring destination guides, structured itineraries and trip enquiry forms.",
    overviewParagraphs: [
      "Travellers researching family holidays, corporate retreats or curated group tours want day-by-day clarity on itineraries, inclusions, seasons and transport options before requesting a custom plan.",
      "We build travel agency websites that turn trip research into bookings through structured destination pages, scannable itinerary timelines, authentic destination photography and fast callback forms.",
    ],
    challengesTitle: "Common bottlenecks on travel agency websites",
    challenges: [
      {
        title: "Cluttered package lists with missing itinerary details",
        detail: "Clean day-wise breakdowns, highlights and clear 'what's included' sections answer traveller questions up front.",
      },
      {
        title: "Slow pages overloaded with unoptimised travel photos",
        detail: "Modern image compression keeps destination imagery vivid while maintaining fast mobile load speeds.",
      },
      {
        title: "Generic enquiry forms",
        detail: "Capturing preferred travel dates, group size and destination interest gives your travel advisors everything needed for a fast reply.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Destination showcases, itineraries and trip enquiry forms" },
      { to: "/seo-content-writing", label: "SEO Content Writing", note: "Helpful destination and seasonal travel guides" },
      { to: "/local-seo", label: "Local SEO Services", note: "Reach travellers searching for local tour operators" },
      { to: "/website-speed-optimisation", label: "Website Speed Optimisation", note: "Fast mobile browsing across photo-rich pages" },
    ],
    relatedProjectSlugs: ["achyutam-organics", "amzcoz", "the-report-desk"],
    relatedBlogSlugs: ["local-seo-coimbatore-2026", "seo-vs-aeo-vs-geo-2026"],
    faqs: [
      {
        q: "Can we organise tours by destination, theme or duration?",
        a: "Yes. We structure package directories so visitors can filter or browse by destination, family trips, honeymoon, corporate retreats or weekend getaways.",
      },
      {
        q: "Can visitors request a customised itinerary directly from a package page?",
        a: "Yes. Every tour page can include a tailored enquiry form and WhatsApp button pre-filled with the destination name.",
      },
      {
        q: "Does content writing help travel agencies rank on Google?",
        a: "Yes. Clear destination guides, best-time-to-visit sections and FAQ answers attract travellers early in their trip planning.",
      },
    ],
  },
  "gyms-fitness": {
    seoTitle: "Web Design & Local SEO for Gyms, CrossFit & Fitness Studios",
    seoDescription:
      "High-energy, mobile-friendly websites for gyms, strength studios, yoga centres and fitness clubs featuring class schedules, trainer profiles and free trial sign-ups.",
    overviewParagraphs: [
      "People searching for a gym or coaching studio nearby look for class timings, equipment or training styles, coach experience, studio location and an easy way to book a trial session.",
      "We build fitness websites that make timetables, programmes (strength, functional training, yoga, personal coaching) and trial bookings effortless on mobile—backed by local SEO to capture neighbourhood searches.",
    ],
    challengesTitle: "What keeps gym prospects from booking a trial visit",
    challenges: [
      {
        title: "Missing class schedules and coaching overview",
        detail: "Prospects want to check morning/evening batch availability and training programmes before walking in.",
      },
      {
        title: "No low-friction first step",
        detail: "A prominent 'Book a Free Trial' or 'Visit the Studio' form converts hesitant browsers far better than a generic contact page.",
      },
      {
        title: "Weak visibility in local neighbourhood searches",
        detail: "Local SEO and Google Business Profile alignment help your gym appear when residents search nearby.",
      },
    ],
    recommendedServices: [
      { to: "/web-design", label: "Website Design & Development", note: "Class timetables, coach profiles and trial booking forms" },
      { to: "/landing-page-design", label: "Landing Page Design", note: "Dedicated pages for transformation challenges or new studios" },
      { to: "/local-seo", label: "Local SEO Services", note: "Rank for city and neighbourhood gym searches" },
      { to: "/google-business-profile-optimisation", label: "Google Business Profile Optimisation", note: "Increase map directions and trial enquiries" },
    ],
    relatedProjectSlugs: ["phoenix-mediclinic", "nirvana-spine-pain-clinic", "chakrabyte-security"],
    relatedBlogSlugs: ["local-seo-coimbatore-2026", "website-design-cost-coimbatore-2026"],
    faqs: [
      {
        q: "Can we display weekly class timetables cleanly on mobile phones?",
        a: "Yes. We format class schedules into clean, responsive cards or day tabs so members can check batch timings comfortably on any phone.",
      },
      {
        q: "Can visitors sign up for a trial pass or personal training consultation online?",
        a: "Yes. Dedicated trial sign-up forms send instant notifications to your front desk and support quick WhatsApp follow-ups.",
      },
      {
        q: "How can a new fitness studio attract local members quickly?",
        a: "Combining a fast landing page with local SEO, accurate Google Business Profile setup and authentic studio photography builds local discovery quickly.",
      },
    ],
  },
};

export const getIndustryDetail = (slug?: string): IndustryDetailData | undefined =>
  slug ? INDUSTRY_DETAILS[slug] : undefined;
