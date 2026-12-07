import { createBrowserRouter } from "react-router-dom";
import {
  LazyAboutPage,
  LazyAnalysisPage,
  LazyHistoryPage,
  LazyHomePage,
  LazyNotFoundPage,
  LazyResultPage,
} from "@/app/lazy-pages";
import { RootLayout } from "@/components/layout/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <LazyHomePage /> },
      { path: "analyze", element: <LazyAnalysisPage /> },
      { path: "analysis/:id", element: <LazyResultPage /> },
      { path: "history", element: <LazyHistoryPage /> },
      { path: "about", element: <LazyAboutPage /> },
      { path: "*", element: <LazyNotFoundPage /> },
    ],
  },
]);
