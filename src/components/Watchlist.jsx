import { Star, TrendingUp } from 'lucide-react'
import { mockPlatforms } from '../data/mockData'

export default function Watchlist({ watchlist, onToggleWatchlist }) {
  const watchedPlatforms = mockPlatforms.filter(p => watchlist.includes(p.platformId))

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-display mb-2">Watchlist</h2>
        <p className="text-caption">Get priority alerts for these platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        {mockPlatforms.map(platform => {
          const isWatched = watchlist.includes(platform.platformId)
          return (
            <div
              key={platform.platformId}
              className={`bg-surface rounded-lg p-6 shadow-card border-2 transition-colors ${
                isWatched ? 'border-primary' : 'border-transparent'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-heading mb-1">{platform.name}</h3>
                  {platform.isVerified && (
                    <span className="text-xs text-primary">✓ Verified</span>
                  )}
                </div>
                <button
                  onClick={() => onToggleWatchlist(platform.platformId)}
                  className={`p-2 rounded-lg transition-colors ${
                    isWatched ? 'bg-accent text-bg' : 'bg-border text-textMuted hover:bg-surfaceHover'
                  }`}
                >
                  <Star className="w-5 h-5" fill={isWatched ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-caption">Avg Reputation</p>
                  <p className="text-heading text-primary">{platform.avgReputationScore}/100</p>
                </div>
                <div>
                  <p className="text-caption">Success Rate</p>
                  <p className="text-heading text-success">{platform.successRate}%</p>
                </div>
                <div>
                  <p className="text-caption">Total Drops</p>
                  <p className="text-heading">{platform.totalDrops}</p>
                </div>
                <div>
                  <p className="text-caption">Status</p>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary">Active</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {watchedPlatforms.length > 0 && (
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <h3 className="text-heading mb-4">Your Watchlist ({watchedPlatforms.length})</h3>
          <div className="space-y-2">
            {watchedPlatforms.map(platform => (
              <div key={platform.platformId} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                <span className="font-medium">{platform.name}</span>
                <button
                  onClick={() => onToggleWatchlist(platform.platformId)}
                  className="text-danger hover:text-danger/80 text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}