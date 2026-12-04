import { Suspense, type ComponentType } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContactActions from "@/components/FloatingContactActions";
import StickyBottomBar from "@/components/StickyBottomBar";
import CalendlyBadge from "@/components/CalendlyBadge";
import ScrollToTopOnNav from "@/components/ScrollToTopOnNav";
import ErrorBoundary from "@/components/ErrorBoundary";

export interface AppPages {
  Home: ComponentType;
  WebDesign: ComponentType;
  Seo: ComponentType;
  Branding: ComponentType;
  Services: ComponentType;
  Locations: ComponentType;
  Industries: ComponentType;
  IndustryDetail: ComponentType;
  SlugPage: ComponentType;
  OurWork: ComponentType;
  ProjectDetail: ComponentType;
  Contact: ComponentType;
  About: ComponentType;
  Blogs: ComponentType;
  BlogPost: ComponentType;
  LegalPage: ComponentType;
  NotFound: ComponentType;
}

const ProjectRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/our-work/${slug}` : "/our-work"} replace />;
};

const AppShell = ({ pages }: { pages: AppPages }) => (
  <div className="min-h-screen flex flex-col">
    <ScrollToTopOnNav />
    <Navbar />
    <main className="flex-1">
      <ErrorBoundary>
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<pages.Home />} />
            <Route path="/web-design" element={<pages.WebDesign />} />
            <Route path="/seo" element={<pages.Seo />} />
            <Route path="/branding" element={<pages.Branding />} />
            <Route path="/services" element={<pages.Services />} />
            <Route path="/locations" element={<pages.Locations />} />
            <Route path="/industries" element={<pages.Industries />} />
            <Route path="/industries/:slug" element={<pages.IndustryDetail />} />
            <Route path="/our-work" element={<pages.OurWork />} />
            <Route path="/our-work/:slug" element={<pages.ProjectDetail />} />
            <Route path="/projects/:slug" element={<ProjectRedirect />} />
            <Route path="/portfolio" element={<Navigate to="/our-work" replace />} />
            <Route path="/about" element={<pages.About />} />
            <Route path="/blogs" element={<pages.Blogs />} />
            <Route path="/blogs/:slug" element={<pages.BlogPost />} />
            <Route path="/contact" element={<pages.Contact />} />
            <Route path="/privacy-policy" element={<pages.LegalPage />} />
            <Route path="/terms-of-use" element={<pages.LegalPage />} />
            <Route path="/service-agreement" element={<pages.LegalPage />} />
            <Route path="/refund-policy" element={<pages.LegalPage />} />
            <Route path="/refund-and-cancellation-policy" element={<Navigate to="/refund-policy" replace />} />
            <Route path="/disclaimer" element={<pages.LegalPage />} />
            <Route path="/cookie-policy" element={<pages.LegalPage />} />
            <Route path="/accessibility" element={<pages.LegalPage />} />
            {/* Service and location landing pages: flat, root-level URLs.
                Placed last so the fixed routes above always win. /logo-design resolves here cleanly. */}
            <Route path="/:slug" element={<pages.SlugPage />} />
            <Route path="*" element={<pages.NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </main>
    <FloatingContactActions />
    <StickyBottomBar />
    <CalendlyBadge />
    <Footer />
  </div>
);

export default AppShell;
