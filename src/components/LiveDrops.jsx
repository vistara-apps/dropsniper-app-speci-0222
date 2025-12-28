import { useState } from 'react'
import DropCard from './DropCard'
import { mockDrops } from '../data/mockData'

export default function LiveDrops({ onClaim, watchlist, onToggleWatchlist, isPremium }) {
  const [filter, setFilter] = useState('all')

  const filteredDrops = mockDrops.filter(drop => {
    if (filter === 'all') return true
    if (filter === 'high') return drop.reputationScore >= 70
    if (filter === 'watchlist') return watchlist.includes(drop.platform)
    return true
  })

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-display mb-2">Live Drops</h2>
        <p className="text-caption">Never miss a USDT FCFS opportunity</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'high', 'watchlist'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === f
                ? 'bg-primary text-bg'
                : 'bg-surface text-textMuted hover:bg-surfaceHover hover:text-text'
            }`}
          >
            {f === 'all' && 'All Drops'}
            {f === 'high' && 'High Rep (70+)'}
            {f === 'watchlist' && 'Watchlist'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredDrops.map(drop => (
          <DropCard
            key={drop.dropId}
            drop={drop}
            onClaim={onClaim}
            isWatched={watchlist.includes(drop.platform)}
            onToggleWatch={() => onToggleWatchlist(drop.platform)}
            isPremium={isPremium}
          />
        ))}
      </div>

      {filteredDrops.length === 0 && (
        <div className="text-center py-12">
          <p className="text-textMuted">No drops match your filters</p>
        </div>
      )}
    </div>
  )
}