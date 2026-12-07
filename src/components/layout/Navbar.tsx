import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Beranda", end: true },
  { to: "/about", label: "Cara kerja", end: false },
  { to: "/history", label: "Riwayat", end: false },
] as const;

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [openRouteKey, setOpenRouteKey] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const mobileMenuOpen = openRouteKey === routeKey;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenRouteKey(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
        className={cn(
          "pointer-events-auto mx-auto flex h-16 max-w-[75rem] items-center justify-between gap-4 rounded-2xl border px-4 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 sm:px-5",
          isScrolled
            ? "border-border-strong/90 bg-surface/94 shadow-card"
            : "border-border/80 bg-surface/78 shadow-soft",
        )}
      >
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-foreground"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-soft transition-transform duration-200 group-hover:scale-[1.04]">
            <ShieldCheck className="size-4" aria-hidden="true" />
          </span>
          <span>CekBukti</span>
        </Link>

        <nav aria-label="Utama" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "relative py-1.5 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-primary"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild size="default">
            <Link to="/analyze">Periksa informasi</Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button asChild size="sm">
            <Link to="/analyze">Periksa</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors hover:bg-secondary/70"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            onClick={() =>
              setOpenRouteKey((prev) => (prev === routeKey ? null : routeKey))
            }
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-[75rem] rounded-2xl border border-border/85 bg-surface/96 p-3 shadow-card backdrop-blur-md md:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-12 items-center rounded-xl px-3.5 text-base font-medium transition-colors",
                      isActive
                        ? "bg-primary-soft text-primary-hover"
                        : "text-foreground hover:bg-secondary/70",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <Button asChild size="lg" className="w-full">
                  <Link to="/analyze">Periksa informasi</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
