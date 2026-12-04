import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppShell, { type AppPages } from "./AppShell";

import Home from "./pages/HomeLanding";
import WebDesign from "./pages/WebDesign";
import Seo from "./pages/Seo";
import Branding from "./pages/Branding";
import Services from "./pages/Services";
import Locations from "./pages/Locations";
import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";
import SlugPage from "./pages/SlugPage";
import OurWork from "./pages/OurWork";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Blogs from "./pages/Blogs";
import BlogPost from "./pages/BlogPost";
import LegalPage from "./pages/LegalPage";
import NotFound from "./pages/NotFound";

import { SERVICE_PAGES } from "@/lib/services";
import { LOCATION_PAGES } from "@/lib/locations";
import { INDUSTRIES } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { BLOG_POSTS } from "@/lib/blog";

const ssrPages: AppPages = {
  Home,
  WebDesign,
  Seo,
  Branding,
  Services,
  Locations,
  Industries,
  IndustryDetail,
  SlugPage,
  OurWork,
  ProjectDetail,
  Contact,
  About,
  Blogs,
  BlogPost,
  LegalPage,
  NotFound,
};

export const PRERENDER_ROUTES: string[] = [
  "/",
  "/web-design",
  "/seo",
  "/branding",
  "/services",
  "/locations",
  "/industries",
  "/our-work",
  "/about",
  "/blogs",
  "/contact",
  "/privacy-policy",
  "/terms-of-use",
  "/service-agreement",
  "/refund-policy",
  "/disclaimer",
  "/cookie-policy",
  "/accessibility",
  ...SERVICE_PAGES.map((s) => `/${s.slug}`),
  ...LOCATION_PAGES.map((l) => `/${l.slug}`),
  ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
  ...BLOG_POSTS.map((b) => `/blogs/${b.slug}`),
  ...PROJECTS.map((p) => `/our-work/${p.slug}`),
];

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <TooltipProvider>
        <Sonner />
        <StaticRouter location={url}>
          <AppShell pages={ssrPages} />
        </StaticRouter>
      </TooltipProvider>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;
  const headTags = helmet
    ? [
        helmet.title.toString(),
        helmet.meta.toString(),
        helmet.link.toString(),
        helmet.script.toString(),
      ]
        .filter(Boolean)
        .join("\n    ")
    : "";

  return { appHtml, headTags };
}
