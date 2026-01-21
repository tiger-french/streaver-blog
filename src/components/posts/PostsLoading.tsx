import { Card, CardHeader, CardFooter } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export function PostsLoading() {
  return (
    <div className="space-y-6 p-6">
      {/* Header skeleton */}
      <div className="mb-8">
        <Skeleton className="h-8 w-1/4 mb-2" />
        <Skeleton className="h-4 w-1/3" variant="text" />
      </div>

      {/* Posts grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="p-6">
            <CardHeader>
              <Skeleton className="h-6 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-1" variant="text" />
              <Skeleton className="h-4 w-3/4" variant="text" />
            </CardHeader>
            <CardFooter>
              <div className="w-full">
                <Skeleton className="h-4 w-1/2 mb-1" variant="text" />
                <Skeleton className="h-3 w-1/3" variant="text" />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
