import { useState } from 'react'
import { Target, Wallet, Bell, Zap } from 'lucide-react'

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0)

  const steps = [
    {
      icon: Target,
      title: 'Never miss a USDT drop',
      description: 'Get instant alerts for FCFS opportunities across 15+ platforms',
    },
    {
      icon: Wallet,
      title: 'Connect your wallet',
      description: 'One-tap claiming with MiniKit integration',
    },
    {
      icon: Bell,
      title: 'Enable notifications',
      description: 'Save this Frame to receive push alerts',
    },
    {
      icon: Zap,
      title: 'Start sniping drops',
      description: 'Beat the bots with reputation-scored opportunities',
    },
  ]

  const currentStep = steps[step]
  const Icon = currentStep.icon

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-primary mx-auto mb-4 flex items-center justify-center">
            <Icon className="w-10 h-10 text-bg" />
          </div>
          <h1 className="text-display mb-2">{currentStep.title}</h1>
          <p className="text-caption">{currentStep.description}</p>
        </div>

        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-primary' : 'bg-border'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => {
            if (step < steps.length - 1) {
              setStep(step + 1)
            } else {
              onComplete()
            }
          }}
          className="w-full py-4 bg-primary text-bg font-semibold rounded-lg hover:bg-primaryHover transition-colors"
        >
          {step < steps.length - 1 ? 'Continue' : 'Start Sniping'}
        </button>

        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="w-full mt-3 py-3 text-textMuted hover:text-text transition-colors"
          >
            Back
          </button>
        )}
      </div>
    </div>
  )
}