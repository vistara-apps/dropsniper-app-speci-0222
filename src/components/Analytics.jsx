import { TrendingUp, DollarSign, Target, Award } from 'lucide-react'
import { mockPlatforms } from '../data/mockData'

export default function Analytics({ claimHistory }) {
  const totalClaims = claimHistory.length
  const successfulClaims = claimHistory.filter(c => c.success).length
  const successRate = totalClaims > 0 ? Math.round((successfulClaims / totalClaims) * 100) : 0
  const totalValue = claimHistory.reduce((sum, c) => sum + parseFloat(c.amount), 0)

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-display mb-2">Analytics</h2>
        <p className="text-caption">Track your drop performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Target}
          label="Total Claims"
          value={totalClaims}
          color="primary"
        />
        <StatCard
          icon={TrendingUp}
          label="Success Rate"
          value={`${successRate}%`}
          color="success"
        />
        <StatCard
          icon={DollarSign}
          label="Total Value"
          value={`$${totalValue.toFixed(2)}`}
          color="accent"
        />
        <StatCard
          icon={Award}
          label="Reputation"
          value="780"
          color="primary"
        />
      </div>

      <div className="bg-surface rounded-lg p-6 shadow-card mb-8">
        <h3 className="text-heading mb-4">Platform Performance</h3>
        <div className="space-y-4">
          {mockPlatforms.map(platform => (
            <div key={platform.platformId} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{platform.name}</span>
                  <span className="text-caption">{platform.successRate}% success</span>
                </div>
                <div className="h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${platform.successRate}%` }}
                  />
                </div>
              </div>
              <div className="text-right">
                <p className="text-caption">Drops</p>
                <p className="font-semibold">{platform.totalDrops}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-heading mb-4">Recent Claims</h3>
        {claimHistory.length === 0 ? (
          <p className="text-textMuted text-center py-8">No claims yet</p>
        ) : (
          <div className="space-y-3">
            {claimHistory.slice(0, 10).map(claim => (
              <div key={claim.id} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                <div>
                  <p className="font-medium">{claim.platform}</p>
                  <p className="text-caption">{new Date(claim.timestamp).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{claim.amount} USDT</p>
                  <p className="text-xs text-success">Success</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center gap-3 mb-2">
        <div className={`w-10 h-10 rounded-lg bg-${color} bg-opacity-20 flex items-center justify-center`}>
          <Icon className={`w-5 h-5 text-${color}`} />
        </div>
        <span className="text-caption">{label}</span>
      </div>
      <p className="text-display">{value}</p>
    </div>
  )
}