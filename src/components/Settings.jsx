import { Crown, Bell, Shield, CreditCard } from 'lucide-react'

export default function Settings({ isPremium, onUpgrade }) {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-display mb-2">Settings</h2>
        <p className="text-caption">Manage your account and preferences</p>
      </div>

      {!isPremium && (
        <div className="bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg p-6 mb-8 border border-accent/30">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
              <Crown className="w-6 h-6 text-bg" />
            </div>
            <div className="flex-1">
              <h3 className="text-heading mb-2">Upgrade to Premium</h3>
              <p className="text-caption mb-4">
                Get unlimited alerts, auto-claim, and advanced analytics for $2.99/month
              </p>
              <button
                onClick={onUpgrade}
                className="px-6 py-3 bg-accent text-bg font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      )}

      {isPremium && (
        <div className="bg-surface rounded-lg p-6 shadow-card mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Crown className="w-6 h-6 text-accent" />
            <h3 className="text-heading">Premium Active</h3>
          </div>
          <p className="text-caption mb-4">You have unlimited access to all features</p>
          <button className="text-danger hover:text-danger/80 text-sm">
            Cancel Subscription
          </button>
        </div>
      )}

      <div className="space-y-4">
        <SettingSection
          icon={Bell}
          title="Notifications"
          description="Manage your alert preferences"
        >
          <div className="space-y-3">
            <SettingToggle label="High reputation drops (70+)" defaultChecked />
            <SettingToggle label="Watchlist alerts" defaultChecked />
            <SettingToggle label="Drop ending soon (5 min)" />
            <SettingToggle label="Claim confirmations" defaultChecked />
          </div>
        </SettingSection>

        <SettingSection
          icon={Shield}
          title="Security"
          description="Wallet and authentication settings"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body">Connected Wallet</span>
              <code className="text-xs bg-bg px-3 py-1 rounded font-mono">
                0x742d...4a8f
              </code>
            </div>
            <button className="text-primary hover:text-primaryHover text-sm">
              Disconnect Wallet
            </button>
          </div>
        </SettingSection>

        <SettingSection
          icon={CreditCard}
          title="Billing"
          description="Payment and subscription management"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body">Plan</span>
              <span className="text-caption">{isPremium ? 'Premium' : 'Free'}</span>
            </div>
            {isPremium && (
              <div className="flex items-center justify-between">
                <span className="text-body">Next billing</span>
                <span className="text-caption">Jan 15, 2025</span>
              </div>
            )}
          </div>
        </SettingSection>
      </div>
    </div>
  )
}

function SettingSection({ icon: Icon, title, description, children }) {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-heading">{title}</h3>
          <p className="text-caption">{description}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

function SettingToggle({ label, defaultChecked = false }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-body">{label}</span>
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="w-5 h-5 rounded bg-border border-border checked:bg-primary"
      />
    </label>
  )
}