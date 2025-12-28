import { motion } from 'framer-motion'
import { X, CheckCircle, AlertCircle } from 'lucide-react'

export default function NotificationToast({ notification, onClose }) {
  const isSuccess = notification.type === 'success'
  const Icon = isSuccess ? CheckCircle : AlertCircle

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`bg-surface border-2 rounded-lg p-4 shadow-elevated ${
        isSuccess ? 'border-primary' : 'border-warning'
      }`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 ${isSuccess ? 'text-primary' : 'text-warning'}`} />
        <div className="flex-1 min-w-0">
          <p className="text-body">{notification.message}</p>
          {notification.drop && (
            <p className="text-caption mt-1">{notification.drop.platform}</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-surfaceHover rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  )
}