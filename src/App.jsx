import { useState } from 'react'
import Sidebar from './components/Sidebar'
import LiveDrops from './components/LiveDrops'
import Analytics from './components/Analytics'
import Watchlist from './components/Watchlist'
import Settings from './components/Settings'
import Onboarding from './components/Onboarding'
import NotificationToast from './components/NotificationToast'

function App() {
  const [currentView, setCurrentView] = useState('drops')
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [isPremium, setIsPremium] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [watchlist, setWatchlist] = useState([])
  const [claimHistory, setClaimHistory] = useState([])

  const addNotification = (notification) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { ...notification, id }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  const handleClaim = (drop) => {
    const claim = {
      id: Date.now(),
      dropId: drop.dropId,
      platform: drop.platform,
      amount: drop.allocationAmount,
      timestamp: new Date().toISOString(),
      success: true,
      txHash: '0x' + Math.random().toString(16).substr(2, 64)
    }
    setClaimHistory(prev => [claim, ...prev])
    addNotification({
      type: 'success',
      message: `✅ Claim successful! ${drop.allocationAmount} USDT secured`,
      drop
    })
  }

  const toggleWatchlist = (platformId) => {
    setWatchlist(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  if (showOnboarding) {
    return <Onboarding onComplete={() => setShowOnboarding(false)} />
  }

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} isPremium={isPremium} />
      
      <main className="flex-1 overflow-y-auto">
        {currentView === 'drops' && (
          <LiveDrops 
            onClaim={handleClaim}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            isPremium={isPremium}
          />
        )}
        {currentView === 'analytics' && (
          <Analytics claimHistory={claimHistory} />
        )}
        {currentView === 'watchlist' && (
          <Watchlist 
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
        )}
        {currentView === 'settings' && (
          <Settings 
            isPremium={isPremium}
            onUpgrade={() => setIsPremium(true)}
          />
        )}
      </main>

      <div className="fixed top-4 right-4 z-50 space-y-2 w-full max-w-sm px-4 sm:px-0">
        {notifications.map(notification => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
          />
        ))}
      </div>
    </div>
  )
}

export default App