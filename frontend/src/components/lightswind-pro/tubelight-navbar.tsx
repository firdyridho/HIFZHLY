/**
 * LandingNavbar — editorial header with unified breakpoints, scrollspy,
 * Lenis anchor navigation, and live top reading-progress hairline.
 */
import React, { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { lenisScrollTo } from "@/lib/lenis";

export interface NavItem {
  name: string;
  url: string;
  icon?: LucideIcon;
}

export interface LandingNavbarProps {
  items: NavItem[];
  className?: string;
  brand?: React.ReactNode;
  rightActions?: React.ReactNode;
}

export function LandingNavbar({
  items,
  className,
  brand,
  rightActions,
}: LandingNavbarProps) {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(items[0]?.name || "");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isClickingRef = useRef(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rAFRef = useRef<number | null>(null);

  // Scroll-aware header state + smooth reading progress
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll & close mobile drawer on resize/Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Scrollspy for hash links on "/"
  useEffect(() => {
    if (location.pathname !== "/" && location.pathname !== "") return;
    const hashItems = items.filter((item) => item.url.startsWith("#"));
    if (hashItems.length === 0) return;

    const onScroll = () => {
      if (isClickingRef.current) return;
      if (rAFRef.current !== null) cancelAnimationFrame(rAFRef.current);

      rAFRef.current = requestAnimationFrame(() => {
        const scrollPos = window.scrollY + 140;
        const winH = window.innerHeight;
        const docH = document.documentElement.scrollHeight;

        if (window.scrollY + winH >= docH - 60) {
          const last = hashItems[hashItems.length - 1];
          if (last) setActiveTab((p) => (p !== last.name ? last.name : p));
          return;
        }

        for (let i = hashItems.length - 1; i >= 0; i--) {
          const item = hashItems[i];
          const el = document.getElementById(item.url.slice(1));
          if (el) {
            const docTop = el.getBoundingClientRect().top + window.scrollY;
            if (scrollPos >= docTop - 40) {
              setActiveTab((p) => (p !== item.name ? item.name : p));
              return;
            }
          }
        }
        if (hashItems[0]) {
          setActiveTab((p) => (p !== hashItems[0].name ? hashItems[0].name : p));
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rAFRef.current !== null) cancelAnimationFrame(rAFRef.current);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, [items, location.pathname]);

  // Route-based active tab
  useEffect(() => {
    if (location.pathname !== "/" && location.pathname !== "") {
      const matched = items.find((item) => item.url === location.pathname);
      if (matched) setActiveTab(matched.name);
    }
  }, [location.pathname, items]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    if (item.url.startsWith("#")) {
      e.preventDefault();
      setActiveTab(item.name);
      isClickingRef.current = true;
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = setTimeout(() => {
        isClickingRef.current = false;
      }, 950);
      lenisScrollTo(item.url, { offset: -72 });
    } else {
      setActiveTab(item.name);
    }
    setIsMobileMenuOpen(false);
  };

  const handleBrandClick = (e: React.MouseEvent) => {
    if (location.pathname === "/" || location.pathname === "") {
      e.preventDefault();
      isClickingRef.current = true;
      setActiveTab(items[0]?.name || "");
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = setTimeout(() => {
        isClickingRef.current = false;
      }, 950);
      lenisScrollTo(0);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-200",
          scrolled || isMobileMenuOpen
            ? "bg-white text-slate-900"
            : "bg-[#faf9f6] text-slate-900",
          className
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          {brand ? (
            brand
          ) : (
            <Link
              to="/"
              onClick={handleBrandClick}
              className="flex items-center gap-2.5 select-none shrink-0 group"
            >
              <img
                src="/logo saja.png"
                alt="Hifzhly"
                className="w-8 h-8 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-black text-base tracking-tight text-slate-900">
                Hifzhly
              </span>
            </Link>
          )}

          {/* Desktop Nav (>= 1024px) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi Utama">
            {items.map((item) => {
              const isActive = activeTab === item.name;
              const isRoute = !item.url.startsWith("#");

              const cls = cn(
                "relative px-3 py-1.5 text-[14px] font-semibold transition-colors duration-150 rounded-md whitespace-nowrap",
                isActive
                  ? "text-emerald-800"
                  : "text-slate-600 hover:text-slate-900"
              );

              const inner = (
                <>
                  {item.name}
                  <span
                    className={cn(
                      "absolute bottom-0 left-3 right-3 h-[2px] bg-emerald-700 transition-transform duration-200 origin-left",
                      isActive ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </>
              );

              return isRoute ? (
                <Link
                  key={item.name}
                  to={item.url}
                  onClick={() => setActiveTab(item.name)}
                  className={cls}
                >
                  {inner}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.url}
                  onClick={(e) => handleNavClick(e, item)}
                  className={cls}
                >
                  {inner}
                </a>
              );
            })}
          </nav>

          {/* Desktop right actions (>= 1024px unified with nav breakpoint) */}
          {rightActions && (
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {rightActions}
            </div>
          )}

          {/* Mobile & Tablet (< 1024px): Quick Primary Link + Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              to="/login"
              className="px-3 py-1.5 text-[13px] font-semibold text-slate-700 hover:text-slate-900 transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="px-3.5 py-1.5 text-[13px] font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors"
            >
              Daftar
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -mr-1 text-slate-800 hover:text-emerald-800 transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Live Scroll Reading Progress Track */}
        <div className="w-full h-[2px] bg-slate-200/70 overflow-hidden">
          <div
            className="h-full bg-emerald-700 origin-left transition-transform duration-75 ease-linear"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Mobile & Tablet Drawer (< 1024px) */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white px-4 sm:px-6 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto ring-1 ring-slate-900/5">
            <nav className="space-y-1" aria-label="Menu Mobile">
              {items.map((item) => {
                const isActive = activeTab === item.name;
                const isRoute = !item.url.startsWith("#");
                const cls = cn(
                  "block px-4 py-3 text-base font-semibold rounded-xl transition-colors",
                  isActive
                    ? "text-emerald-900 bg-emerald-50"
                    : "text-slate-800 hover:bg-slate-100"
                );
                return isRoute ? (
                  <Link
                    key={item.name}
                    to={item.url}
                    onClick={() => {
                      setActiveTab(item.name);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cls}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.url}
                    onClick={(e) => handleNavClick(e, item)}
                    className={cls}
                  >
                    {item.name}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 pt-4 bg-slate-50 rounded-2xl p-3 flex flex-col gap-2">
              <Link
                to="/download"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-white text-slate-800 font-semibold text-sm hover:bg-slate-100 transition-colors"
              >
                Unduh Aplikasi Android / Web
              </Link>
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-white text-slate-800 font-semibold text-sm hover:bg-slate-100 transition-colors"
              >
                Masuk Akun Santri
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-emerald-800 text-white font-bold text-sm hover:bg-emerald-900 transition-colors"
              >
                Mulai Murojaah Gratis
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default LandingNavbar;
