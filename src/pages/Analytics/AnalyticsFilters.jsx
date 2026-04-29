import { Select } from '../../components/ui'
import { ANALYTICS_RANGE_OPTIONS } from '../../utils'

export function AnalyticsFilters({ range, onChange }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Select value={range} onChange={(event) => onChange(event.target.value)}>
        {ANALYTICS_RANGE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>
      <Select defaultValue="Revenue">
        <option>Revenue</option>
        <option>Orders</option>
        <option>Profit</option>
      </Select>
      <Select defaultValue="All Channels">
        <option>All Channels</option>
        <option>Organic</option>
        <option>Paid Ads</option>
        <option>Social</option>
        <option>Referral</option>
      </Select>
    </div>
  )
}
