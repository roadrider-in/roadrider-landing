import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { EDITORIAL_EASE } from "@/components/AnimatedSection";
import { ROADRIDER_ROUTES } from "@/config/links";
import { scrollToTarget } from "@/hooks/useLenis";

interface NavItem {
  label: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", sectionId: "#home" },
  { label: "Services", sectionId: "#services" },
  { label: "For Partners", sectionId: "#ecosystem" },
  { label: "About", sectionId: "#about" },
  { label: "Contact", sectionId: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#home");
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active homepage section via IntersectionObserver
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Close drawer on route change and lock body scroll when open
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  function handleNavClick(sectionId: string) {
    setMobileOpen(false);
    if (isHome) {
      scrollToTarget(sectionId);
    } else {
      navigate(`/${sectionId}`);
      window.setTimeout(() => scrollToTarget(sectionId), 120);
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "border-b border-white/10 bg-[#171514]/92 py-3 backdrop-blur-xl shadow-[0_10px_35px_-15px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#171514]/80 via-[#171514]/35 to-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                scrollToTarget("#home");
              }
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C84B31] rounded-lg"
            aria-label="RoadRider Home"
          >
            <BrandLogo height={38} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84B31] ${
                    isActive
                      ? "text-white"
                      : "text-[#D4CEC7] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick("#download")}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#C84B31] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D45B37] hover:shadow-[0_10px_25px_-8px_rgba(200,75,49,0.7)] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get Started</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#171514]/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={
                shouldReduceMotion ? { x: 0 } : { x: "100%" }
              }
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile Navigation"
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#171514] px-6 pt-24 pb-8 text-white shadow-2xl border-l border-white/10"
            >
              <div className="space-y-2">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B96846]">
                  Explore RoadRider
                </p>
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.sectionId}
                    type="button"
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, x: 18 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.04,
                      duration: 0.35,
                      ease: EDITORIAL_EASE,
                    }}
                    onClick={() => handleNavClick(item.sectionId)}
                    className="flex w-full items-center justify-between border-b border-white/10 py-3.5 text-left font-display text-2xl font-semibold text-white transition-colors hover:text-[#C84B31] cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-white/40" />
                  </motion.button>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <p className="text-xs uppercase tracking-[0.16em] text-white/50">
                  Direct App Downloads
                </p>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-medium">
                  <Link
                    to={ROADRIDER_ROUTES.userApp}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/15 bg-white/5 px-2 py-2.5 hover:border-[#C84B31] hover:bg-[#C84B31]/15 transition-colors"
                  >
                    Customer
                  </Link>
                  <Link
                    to={ROADRIDER_ROUTES.riderApp}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/15 bg-white/5 px-2 py-2.5 hover:border-[#C84B31] hover:bg-[#C84B31]/15 transition-colors"
                  >
                    Rider
                  </Link>
                  <Link
                    to={ROADRIDER_ROUTES.vendorApp}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-white/15 bg-white/5 px-2 py-2.5 hover:border-[#C84B31] hover:bg-[#C84B31]/15 transition-colors"
                  >
                    Vendor
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavClick("#download")}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C84B31] py-3.5 text-sm font-semibold text-white hover:bg-[#D45B37] transition-colors cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
