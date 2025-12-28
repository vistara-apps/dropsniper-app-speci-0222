import { Shield, AlertTriangle, AlertCircle } from 'lucide-react'

export default function ReputationBadge({ score }) {
  const getVariant = () => {
    if (score >= 70) return { bg: 'bg-primary', text: 'text-bg', icon: Shield, label: 'High' }
    if (score >= 40) return { bg: 'bg-warning', text: 'text-bg', icon: AlertTriangle, label: 'Medium' }
    return { bg: 'bg-danger', text: 'text-bg', icon: AlertCircle, label: 'Low' }
  }

  const variant = getVariant()
  const Icon = variant.icon

  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${variant.bg} ${variant.text}`}>
      <Icon className="w-4 h-4" />
      <span className="font-semibold text-sm">{score}/100</span>
      <span className="text-xs opacity-90">{variant.label}</span>
    </div>
  )
}