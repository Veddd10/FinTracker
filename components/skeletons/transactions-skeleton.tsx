import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function TransactionsSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-36" />
        <Skeleton className="h-4 w-48" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-32" />
          </div>

          <div className="rounded-md border">
            <div className="grid grid-cols-1 md:grid-cols-5 p-4 border-b">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
            </div>

            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-5 p-4 border-b">
                <Skeleton className="h-5 w-32 mb-2 md:mb-0" />
                <Skeleton className="h-5 w-24 mb-2 md:mb-0" />
                <Skeleton className="h-5 w-28 mb-2 md:mb-0" />
                <Skeleton className="h-5 w-20 mb-2 md:mb-0" />
                <Skeleton className="h-5 w-24" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
