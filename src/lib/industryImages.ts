import { PAGE_BANNERS } from "@/lib/banners";

/**
 * Curated online stock photographs mapped 1:1 to every industry slug.
 * Each URL uses high-resolution landscape cropping tuned for 16:10 industry cards and banners.
 */
export const INDUSTRY_IMAGES: Record<string, { url: string; alt: string }> = {
  "dental-clinics": {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    alt: "Modern bright dental clinic treatment room and dental chair",
  },
  "interior-designers": {
    url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80",
    alt: "Contemporary bespoke residential living room interior design",
  },
  "real-estate": {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    alt: "Modern architectural luxury villa and residential property exterior",
  },
  "solar-companies": {
    url: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
    alt: "Solar photovoltaic panels installed under clear blue sky",
  },
  restaurants: {
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    alt: "Warm contemporary restaurant dining room and table seating",
  },
  "salons-spas": {
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    alt: "Modern hair salon and beauty styling studio interior",
  },
  schools: {
    url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80",
    alt: "Bright school and academic coaching classroom interior",
  },
  boutiques: {
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
    alt: "Curated fashion boutique store interior and garment racks",
  },
  "hospitals-clinics": {
    url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    alt: "Modern hospital and specialty medical clinic reception corridor",
  },
  "construction-companies": {
    url: "https://plus.unsplash.com/premium_photo-1681989486976-9ec9d2eac57a?auto=format&fit=crop&w=900&q=80",
    alt: "Civil construction engineers reviewing structural building site",
  },
  "travel-agencies": {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    alt: "Scenic coastal holiday beach destination at sunrise",
  },
  "gyms-fitness": {
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
    alt: "Modern fitness studio weight rack and workout training floor",
  },
};

export const getIndustryImage = (slug?: string): { url: string; alt: string } => {
  if (slug && INDUSTRY_IMAGES[slug]) {
    return INDUSTRY_IMAGES[slug];
  }
  return {
    url: PAGE_BANNERS.website,
    alt: "Custom business website design by Zyra Digitals",
  };
};
