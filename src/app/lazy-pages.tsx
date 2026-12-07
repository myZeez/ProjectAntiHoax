import { lazy, Suspense } from "react";
import { Container } from "@/components/layout/PageContainer";
import { Section } from "@/components/layout/Section";
import { Skeleton } from "@/components/ui/skeleton";

const HomePageChunk = lazy(() =>
  import("@/pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const AnalysisPageChunk = lazy(() =>
  import("@/pages/AnalysisPage").then((m) => ({ default: m.AnalysisPage })),
);
const ResultPageChunk = lazy(() =>
  import("@/pages/ResultPage").then((m) => ({ default: m.ResultPage })),
);
const HistoryPageChunk = lazy(() =>
  import("@/pages/HistoryPage").then((m) => ({ default: m.HistoryPage })),
);
const AboutPageChunk = lazy(() =>
  import("@/pages/AboutPage").then((m) => ({ default: m.AboutPage })),
);
const NotFoundPageChunk = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <Section spacing="md">
      <Container size="narrow" className="space-y-4" aria-busy="true">
        <Skeleton className="h-6 w-32 rounded-full" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-44 w-full rounded-2xl" />
      </Container>
    </Section>
  );
}

export function LazyHomePage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <HomePageChunk />
    </Suspense>
  );
}

export function LazyAnalysisPage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <AnalysisPageChunk />
    </Suspense>
  );
}

export function LazyResultPage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <ResultPageChunk />
    </Suspense>
  );
}

export function LazyHistoryPage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <HistoryPageChunk />
    </Suspense>
  );
}

export function LazyAboutPage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <AboutPageChunk />
    </Suspense>
  );
}

export function LazyNotFoundPage() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <NotFoundPageChunk />
    </Suspense>
  );
}
