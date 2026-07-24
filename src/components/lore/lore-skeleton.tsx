import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export function LoreSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-6">
      <Card className="lg:col-span-1 p-5 flex flex-col items-center text-center gap-4">
        <Skeleton className="size-40 rounded-2xl" />
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-3 w-24" />
        <div className="flex gap-2 w-full">
          <Skeleton className="h-6 flex-1 rounded-full" />
          <Skeleton className="h-6 flex-1 rounded-full" />
        </div>
      </Card>
      <div className="lg:col-span-2 flex flex-col gap-5">
        <Card className="p-5">
          <Skeleton className="h-4 w-40 mb-3" />
          <Skeleton className="h-3 w-full mb-2" />
          <Skeleton className="h-3 w-11/12 mb-2" />
          <Skeleton className="h-3 w-3/4" />
        </Card>
        <Card className="p-5">
          <Skeleton className="h-4 w-32 mb-3" />
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
