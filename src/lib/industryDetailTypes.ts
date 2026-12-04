export type IndustryDetailData = {
  seoTitle: string;
  seoDescription: string;
  overviewParagraphs: string[];
  rightCardTitle: string;
  rightCardPoints: string[];
  howWeHelpTitle: string;
  howWeHelpSteps: {
    step: string;
    title: string;
    whatWeDo: string;
    outcome: string;
  }[];
  pagesWeBuildTitle: string;
  pagesWeBuild: { name: string; purpose: string }[];
  challengesTitle: string;
  challenges: { title: string; detail: string }[];
  recommendedServices: { to: string; label: string; note: string }[];
  relatedProjectSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { q: string; a: string }[];
};
