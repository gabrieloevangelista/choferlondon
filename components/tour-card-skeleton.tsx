import { Skeleton } from "@/components/ui/skeleton"

export function TourCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-slate-200/90 flex flex-col h-full overflow-hidden">
      <div className="relative aspect-[16/10] bg-slate-100">
        <Skeleton className="w-full h-full rounded-none" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <Skeleton className="h-3 w-24 mb-2.5" />
        <Skeleton className="h-6 w-4/5 mb-3" />
        <Skeleton className="h-4 w-full mb-1.5" />
        <Skeleton className="h-4 w-2/3 mb-5" />
        <div className="flex items-center gap-4 mb-5 mt-auto">
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-14" />
        </div>
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-11 w-24 rounded-md" />
        </div>
      </div>
    </div>
  )
}
