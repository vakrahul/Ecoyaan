import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} aria-hidden="true" />;
}

export function CartSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading cart items" aria-busy="true">
      {[0, 1].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-4 flex gap-4 border border-gray-100">
          <Skeleton className="w-20 h-20 rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-2 py-1">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-5 w-1/4 mt-2" />
          </div>
        </div>
      ))}
      <div className="bg-white rounded-2xl p-5 space-y-3 border border-gray-100 mt-6">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-5 w-2/5 mt-2" />
      </div>
    </div>
  );
}
