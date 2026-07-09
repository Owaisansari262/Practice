import StatsCards from './StatsCards'
import RevenueChart from './RevenueChart'
import ActivityFeed from './ActivityFeed'
import UsersTable from './UsersTable'
import DonutChart from './DonutChart'

export default function Overview() {

  return (
    <div className="d-flex flex-column gap-4 mx-auto" style={{ maxWidth: 1280 }}>
      {/* Page title */}
      <div>
        <h1 className="h4 mb-3" style={{ color: '#e2e8f0', fontWeight: 700 }}>Dashboard Overview</h1>
        <p className="small" style={{ color: '#64748b', marginTop: 0 }}>
          Welcome back, Owais
        </p>
      </div>

      {/* Stats row */}
      <StatsCards />

      {/* Charts row */}
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <RevenueChart />
        </div>
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">
          <DonutChart />
          <ActivityFeed />
        </div>
      </div>

      {/* Table */}
      <UsersTable />
    </div>
  )
}

