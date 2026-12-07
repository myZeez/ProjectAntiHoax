import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/ui/motion-primitives";
import { cn } from "@/lib/utils";

export function RootLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>

      <Navbar />

      <main
        id="main-content"
        className={cn("flex-1", !isHome && "pt-20 sm:pt-24")}
      >
        <PageTransition routeKey={pathname}>
          <Outlet />
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}
