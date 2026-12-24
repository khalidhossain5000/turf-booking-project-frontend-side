import { Skeleton } from "@/components/ui/skeleton";


const TurfDetailsSkeleton = () => {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-4">
        <Skeleton className="aspect-video w-full rounded-2xl" />
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="h-136 w-full rounded-2xl" />
    </div>
  );
};

export default TurfDetailsSkeleton;