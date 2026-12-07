import { apiFetch, ApiClientError } from "@/lib/api-client";
import { env } from "@/lib/env";
import {
  createMockAnalysis,
  getMockAnalysis,
  listMockAnalyses,
} from "@/features/analyses/api/mock-analyses";
import {
  analysisResponseSchema,
  createAnalysisResponseSchema,
} from "@/features/analyses/schemas/analysis-response.schema";
import type {
  AnalysesHistoryParams,
  AnalysesHistoryResponse,
  Analysis,
  CreateAnalysisResponse,
} from "@/features/analyses/types/analysis.types";

export interface CreateAnalysisInput {
  image: File;
  language?: string;
}

export async function createAnalysis(
  input: CreateAnalysisInput,
): Promise<CreateAnalysisResponse> {
  if (env.useMockApi) {
    return createMockAnalysis(input.image);
  }

  const formData = new FormData();
  formData.append("image", input.image);
  if (input.language) {
    formData.append("language", input.language);
  }

  const raw = await apiFetch<unknown>("/analyses", {
    method: "POST",
    body: formData,
    timeoutMs: 60_000,
  });

  const parsed = createAnalysisResponseSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiClientError(
      "Respons pembuatan pemeriksaan dari server tidak sesuai kontrak.",
      502,
      "INVALID_API_CONTRACT",
    );
  }

  return parsed.data;
}

export async function getAnalysis(id: string): Promise<Analysis> {
  if (env.useMockApi) {
    const analysis = await getMockAnalysis(id);
    if (!analysis) {
      throw new ApiClientError(
        "Pemeriksaan tidak ditemukan pada sesi mock saat ini.",
        404,
        "NOT_FOUND",
      );
    }
    return analysis;
  }

  const raw = await apiFetch<unknown>(`/analyses/${encodeURIComponent(id)}`);
  const parsed = analysisResponseSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ApiClientError(
      "Data hasil pemeriksaan dari server tidak sesuai format yang diharapkan.",
      502,
      "INVALID_API_CONTRACT",
    );
  }

  return parsed.data;
}

type RawHistoryApiResponse =
  | unknown[]
  | {
      data?: unknown[];
      items?: unknown[];
      meta?: {
        current_page?: number;
        page?: number;
        per_page?: number;
        total?: number;
        last_page?: number;
        total_pages?: number;
      };
    };

function parseAnalysisList(rawItems: unknown[]): Analysis[] {
  const validItems: Analysis[] = [];
  for (const item of rawItems) {
    const parsed = analysisResponseSchema.safeParse(item);
    if (parsed.success) {
      validItems.push(parsed.data);
    }
  }
  return validItems;
}

function normalizeHistoryResponse(
  raw: RawHistoryApiResponse,
  fallbackPage: number,
  fallbackPerPage: number,
): AnalysesHistoryResponse {
  if (Array.isArray(raw)) {
    const items = parseAnalysisList(raw);
    const total = items.length;
    return {
      items,
      meta: {
        page: 1,
        per_page: Math.max(1, total || fallbackPerPage),
        total,
        total_pages: 1,
      },
    };
  }

  const rawList = Array.isArray(raw.items)
    ? raw.items
    : Array.isArray(raw.data)
      ? raw.data
      : [];
  const items = parseAnalysisList(rawList);
  const total = raw.meta?.total ?? items.length;
  const perPage = raw.meta?.per_page ?? fallbackPerPage;
  const page = raw.meta?.page ?? raw.meta?.current_page ?? fallbackPage;
  const totalPages =
    raw.meta?.total_pages ??
    raw.meta?.last_page ??
    Math.max(1, Math.ceil(total / Math.max(1, perPage)));

  return {
    items,
    meta: {
      page,
      per_page: perPage,
      total,
      total_pages: totalPages,
    },
  };
}

export async function listAnalyses(
  params: AnalysesHistoryParams = {},
): Promise<AnalysesHistoryResponse> {
  if (env.useMockApi) {
    return listMockAnalyses(params);
  }

  const query = new URLSearchParams();
  if (params.search?.trim()) query.set("q", params.search.trim());
  if (params.verdict && params.verdict !== "all") {
    query.set("verdict", params.verdict);
  }
  if (params.page && params.page > 1) query.set("page", String(params.page));
  if (params.perPage) query.set("per_page", String(params.perPage));

  const queryString = query.toString();
  const path = queryString ? `/analyses?${queryString}` : "/analyses";

  const raw = await apiFetch<RawHistoryApiResponse>(path);
  return normalizeHistoryResponse(raw, params.page ?? 1, params.perPage ?? 10);
}

/**
 * Optional endpoint ready when backend Laravel supports deleting an analysis.
 */
export async function deleteAnalysis(id: string): Promise<void> {
  if (env.useMockApi) {
    return;
  }

  await apiFetch<void>(`/analyses/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
