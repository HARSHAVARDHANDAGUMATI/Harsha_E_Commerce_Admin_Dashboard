import { useState } from 'react'
import { PageContainer } from '../../components/layout'
import { ChartSkeleton } from '../../components/loaders/ChartSkeleton'
import { Card } from '../../components/ui'
import { useFetch } from '../../hooks'
import { getAnalytics } from '../../services/analyticsService'
import { AnalyticsCharts } from './AnalyticsCharts'
import { AnalyticsFilters } from './AnalyticsFilters'

export function Analytics() {
  const { data, loading } = useFetch(getAnalytics)
  const [range, setRange] = useState('Last 30 days')

  return (
    <PageContainer title="Analytics" subtitle="Dive into trends, conversions, and performance by channel.">
      <Card>
        <AnalyticsFilters range={range} onChange={setRange} />
      </Card>
      {loading ? <ChartSkeleton /> : <AnalyticsCharts analytics={data} range={range} />}
    </PageContainer>
  )
}
