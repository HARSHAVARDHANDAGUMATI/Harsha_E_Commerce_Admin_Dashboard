import { Card } from '../ui'
import { Skeleton } from './Skeleton'

export function ChartSkeleton() {
  return (
    <Card className="space-y-4">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-72 w-full" />
    </Card>
  )
}
