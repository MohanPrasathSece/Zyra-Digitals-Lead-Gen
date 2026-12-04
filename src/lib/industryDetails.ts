import type { IndustryDetailData } from "@/lib/industryDetailTypes";
import { INDUSTRY_DETAILS_PART_1 } from "@/lib/industryDetailsPart1";
import { INDUSTRY_DETAILS_PART_2 } from "@/lib/industryDetailsPart2";

export type { IndustryDetailData };

export const INDUSTRY_DETAILS: Record<string, IndustryDetailData> = {
  ...INDUSTRY_DETAILS_PART_1,
  ...INDUSTRY_DETAILS_PART_2,
};

export const getIndustryDetail = (slug?: string): IndustryDetailData | undefined =>
  slug ? INDUSTRY_DETAILS[slug] : undefined;
