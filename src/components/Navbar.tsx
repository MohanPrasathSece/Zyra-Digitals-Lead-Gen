import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, type NavLink } from "@/lib/site";
import BrandWordmark from "@/components/BrandWordmark";

const SUB_SERVICE_ROUTES = new Set([
  "/services",
  "/branding",
  "/logo-design",
  "/ecommerce-website-design",
  "/website-redesign",
  "/landing-page-design",
  "/website-maintenance",
  "/local-seo",
  "/google-business-profile-optimisation",
  "/ui-ux-design",
  "/mvp-development",
  "/website-speed-optimisation",
  "/wordpress-website-design",
  "/seo-content-writing",
]);

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const isActive = (link: NavLink) => {
    const currentPath = location.pathname;
    if (link.to === "/services") {
      return SUB_SERVICE_ROUTES.has(currentPath);
    }
    if (link.to === "/our-work") {
      return (
        currentPath === "/our-work" ||
        currentPath.startsWith("/our-work/") ||
        currentPath.startsWith("/projects/")
      );
    }
    if (link.to === "/blogs") {
      return (
        currentPath === "/blogs" ||
        currentPath.startsWith("/blogs/") ||
        currentPath.startsWith("/blog/")
      );
    }
    if (link.to === "/industries") {
      return (
        currentPath === "/industries" ||
        currentPath.startsWith("/industries/")
      );
    }
    return link.children ? currentPath.startsWith(link.to) : currentPath === link.to;
  };

  const handleNavClick = (to: string) => {
    if (location.pathname === to) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-100" style={{ boxShadow: "var(--shadow-sm)" }}>
      <div className="container mx-auto flex items-center justify-between py-2 px-4 sm:px-6">
        <Link to="/" className="flex items-center shrink-0" aria-label="Zyra Digitals home">
          <BrandWordmark compact />
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          {NAV_LINKS.map((link) => (
            <div key={link.to} className="relative group">
              <Link
                to={link.to}
                onClick={() => handleNavClick(link.to)}
                className={`relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-xs font-semibold tracking-normal transition-colors xl:px-2.5 xl:text-sm ${
                  isActive(link)
                    ? "text-primary"
                    : "text-slate-800 hover:text-primary"
                }`}
              >
                {link.label}
                {link.children && (
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="text-slate-500 transition-transform duration-200 group-hover:rotate-180 group-hover:text-primary"
                  />
                )}
                {isActive(link) && (
                  <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-primary rounded-full" />
                )}
              </Link>

              {link.children && (
                <div className="absolute left-0 top-full z-50 hidden pt-2.5 group-hover:block group-focus-within:block">
                  <div className="w-[min(44rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_45px_-20px_rgba(15,23,42,0.35)]">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 bg-slate-50/70">
                      <p className="text-xs font-semibold text-slate-600">
                        All Services We Provide
                      </p>
                      <Link
                        to={link.to}
                        onClick={() => handleNavClick(link.to)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        View all services <ArrowRight size={13} />
                      </Link>
                    </div>
                    <div className="grid max-h-[min(70vh,30rem)] grid-cols-2 md:grid-cols-3 gap-1 overflow-y-auto p-3">
                      {link.children.map((child) => {
                        const childActive = location.pathname === child.to;
                        return (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => handleNavClick(child.to)}
                            className={`group/item flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                              childActive
                                ? "bg-blue-50 text-primary font-semibold"
                                : "text-slate-700 hover:bg-blue-50 hover:text-primary"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/80" />
                              {child.label}
                            </span>
                            <ArrowRight
                              size={13}
                              className="shrink-0 text-slate-300 group-hover/item:text-primary transition-colors"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden xl:inline-flex items-center px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 active:scale-95 transition-all duration-200 whitespace-nowrap"
        >
          Request a Quote
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg p-2 text-foreground hover:bg-primary/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Scrollable mobile menu bounded inside viewport */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t border-border bg-card shadow-md overflow-y-auto overscroll-contain"
          style={{ maxHeight: "calc(100dvh - 4rem)", WebkitOverflowScrolling: "touch" }}
        >
          <div className="container mx-auto px-4 pt-3 pb-8 sm:px-6">
            <div className="space-y-1">
              {NAV_LINKS.map((link) => {
                const isExpanded = openDropdown === link.to;
                return (
                  <div key={link.to}>
                    <div className="flex items-center gap-2">
                      <Link
                        to={link.to}
                        onClick={() => handleNavClick(link.to)}
                        className={`flex-1 rounded-lg px-3 py-3 text-sm font-semibold tracking-normal transition-colors ${
                          isActive(link)
                            ? "bg-primary/10 text-primary"
                            : "text-slate-800 hover:bg-slate-100 hover:text-primary"
                        }`}
                      >
                        {link.label}
                      </Link>
                      {link.children && (
                        <button
                          type="button"
                          onClick={() => setOpenDropdown(isExpanded ? null : link.to)}
                          aria-label={`Toggle ${link.label} links`}
                          aria-expanded={isExpanded}
                          className="rounded-lg p-3 text-foreground hover:bg-primary/5"
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {link.children && isExpanded && (
                      <div className="ml-3 mb-2 max-h-[50dvh] overflow-y-auto overscroll-contain rounded-xl border-l-2 border-primary/25 bg-blue-50/70 py-2 pl-3 pr-2">
                        <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                          All services
                        </p>
                        {link.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => handleNavClick(child.to)}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <Link
              to="/contact"
              onClick={() => handleNavClick("/contact")}
              className="mt-3 flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
