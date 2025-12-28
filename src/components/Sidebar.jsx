import { Target, TrendingUp, Star, Settings, Crown } from 'lucide-react'

export default function Sidebar({ currentView, onViewChange, isPremium }) {
  const navItems = [
    { id: 'drops', label: 'Live Drops', icon: Target },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'watchlist', label: 'Watchlist', icon: Star },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Target className="w-6 h-6 text-bg" />
          </div>
          <div>
            <h1 className="text-heading">DropSniper</h1>
            {isPremium && (
              <div className="flex items-center gap-1 text-xs text-accent">
                <Crown className="w-3 h-3" />
                <span>Premium</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary text-bg' 
                  : 'text-textMuted hover:bg-surfaceHover hover:text-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="text-caption">
          <p>Reputation Score</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '78%' }} />
            </div>
            <span className="text-text font-semibold">780</span>
          </div>
        </div>
      </div>
    </aside>
  )
}