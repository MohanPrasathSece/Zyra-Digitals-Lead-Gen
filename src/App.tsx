import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazyWithRetry } from "@/lib/lazyWithRetry";
import AppShell, { type AppPages } from "./AppShell";
import Home from "./pages/HomeLanding";

// Route-level code splitting with automatic chunk retry
const clientPages: AppPages = {
  Home,
  WebDesign: lazyWithRetry(() => import("./pages/WebDesign")),
  Seo: lazyWithRetry(() => import("./pages/Seo")),
  Branding: lazyWithRetry(() => import("./pages/Branding")),
  Services: lazyWithRetry(() => import("./pages/Services")),
  Locations: lazyWithRetry(() => import("./pages/Locations")),
  Industries: lazyWithRetry(() => import("./pages/Industries")),
  IndustryDetail: lazyWithRetry(() => import("./pages/IndustryDetail")),
  SlugPage: lazyWithRetry(() => import("./pages/SlugPage")),
  OurWork: lazyWithRetry(() => import("./pages/OurWork")),
  ProjectDetail: lazyWithRetry(() => import("./pages/ProjectDetail")),
  Contact: lazyWithRetry(() => import("./pages/Contact")),
  About: lazyWithRetry(() => import("./pages/About")),
  Blogs: lazyWithRetry(() => import("./pages/Blogs")),
  BlogPost: lazyWithRetry(() => import("./pages/BlogPost")),
  LegalPage: lazyWithRetry(() => import("./pages/LegalPage")),
  NotFound: lazyWithRetry(() => import("./pages/NotFound")),
};

const App = () => (
  <HelmetProvider>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AppShell pages={clientPages} />
      </BrowserRouter>
    </TooltipProvider>
  </HelmetProvider>
);

export default App;
