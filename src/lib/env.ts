/**
 * Validated public frontend environment configuration.
 * Never store private tokens or AI keys in VITE_* variables.
 */
export const env = {
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") ||
    "http://localhost:8000/api",
  /**
   * Temporary mock API mode while the Laravel backend is not yet connected.
   * Set VITE_USE_MOCK_API=false in .env to call the real backend.
   */
  useMockApi: import.meta.env.VITE_USE_MOCK_API !== "false",
} as const;
