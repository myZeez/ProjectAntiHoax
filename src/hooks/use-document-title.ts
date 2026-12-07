import { useEffect } from "react";

const SITE_NAME = "CekBukti";

/**
 * Updates the browser tab title for SPA route transitions (WCAG 2.4.2).
 */
export function useDocumentTitle(pageTitle: string) {
  useEffect(() => {
    document.title = `${pageTitle} | ${SITE_NAME}`;
  }, [pageTitle]);
}
