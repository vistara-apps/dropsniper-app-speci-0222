import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Clock, Shield, ExternalLink, Share2 } from 'lucide-react'
import ReputationBadge from './ReputationBadge'

export default function DropCard({ drop, onClaim, isWatched, onToggleWatch, isPremium }) {
  const [claiming, setClaiming] = useState(false)
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(drop.endTime))

  function calculateTimeLeft(endTime) {
    const end = new Date(endTime)
    const now = new Date()
    const diff = end - now
    const minutes = Math.floor(diff / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleClaim = async () => {
    setClaiming(true)
    setTimeout(() => {
      onClaim(drop)
      setClaiming(false)
    }, 1500)
  }

  const isLive = drop.status === 'live'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-surface rounded-lg p-6 shadow-card ${
        isLive ? 'ring-2 ring-primary shadow-glow' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-heading">{drop.platform}</h3>
            {isLive && (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="px-2 py-1 bg-primary text-bg text-xs font-bold rounded"
              >
                LIVE
              </motion.span>
            )}
          </div>
          <p className="text-caption">{drop.tokenSymbol} Drop</p>
        </div>
        
        <button
          onClick={onToggleWatch}
          className={`p-2 rounded-lg transition-colors ${
            isWatched ? 'bg-accent text-bg' : 'bg-border text-textMuted hover:bg-surfaceHover'
          }`}
        >
          <Star className="w-5 h-5" fill={isWatched ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-caption">Allocation</span>
          <span className="text-heading text-primary">{drop.allocationAmount} USDT</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-caption">Reputation</span>
          <ReputationBadge score={drop.reputationScore} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-caption flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Time Left
          </span>
          <span className="font-mono text-text">{timeLeft}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-caption">Chain</span>
          <span className="text-text">Base</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleClaim}
          disabled={claiming || !isLive || (!isPremium && drop.reputationScore < 70)}
          className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
            claiming
              ? 'bg-border text-textMuted cursor-wait'
              : isLive && (isPremium || drop.reputationScore >= 70)
              ? 'bg-primary text-bg hover:bg-primaryHover active:scale-95'
              : 'bg-border text-textMuted cursor-not-allowed'
          }`}
        >
          {claiming ? 'Claiming...' : 'Claim Now'}
        </button>

        <button className="p-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover transition-colors">
          <Share2 className="w-5 h-5" />
        </button>

        <button className="p-3 bg-surface border border-border rounded-lg hover:bg-surfaceHover transition-colors">
          <ExternalLink className="w-5 h-5" />
        </button>
      </div>

      {!isPremium && drop.reputationScore < 70 && (
        <p className="text-xs text-warning mt-2 text-center">
          Premium required for medium-rep drops
        </p>
      )}
    </motion.div>
  )
}