import { Card } from '../ui'
import { Skeleton } from './Skeleton'

export function TableSkeleton({ rows = 5 }) {
  return (
    <Card className="space-y-4">
      <Skeleton className="h-6 w-48" />
      {Array.from({ length: rows }).map((_, index) => (
        <Skeleton key={index} className="h-16 w-full" />
      ))}
    </Card>
  )
}
