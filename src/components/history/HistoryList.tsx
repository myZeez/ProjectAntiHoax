import { HistoryItem } from "@/components/history/HistoryItem";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Analysis } from "@/features/analyses/types/analysis.types";

export interface HistoryListProps {
  items: Analysis[];
}

export function HistoryList({ items }: HistoryListProps) {
  return (
    <ul className="space-y-4">
      {items.map((analysis) => (
        <li key={analysis.id}>
          <HistoryItem analysis={analysis} />
        </li>
      ))}
    </ul>
  );
}

export function HistoryListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      className="space-y-4"
      aria-busy="true"
      aria-label="Memuat daftar riwayat pemeriksaan"
    >
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="shadow-soft">
          <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:p-5">
            <Skeleton className="h-36 w-full shrink-0 rounded-lg sm:h-24 sm:w-28" />
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-5 w-32 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-6 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
              <div className="flex items-center justify-between pt-1">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
