function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Settings</h2>
          <p className="text-on-surface-variant font-body-lg mt-2">Adjust your workspace preferences and notification controls.</p>
        </div>
        <button className="btn-primary rounded-full px-5 py-3 text-sm font-semibold shadow-[0_20px_40px_rgba(157,78,221,0.25)]">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="glass-card rounded-xl p-card-padding space-y-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Profile</h3>
          <div className="space-y-3">
            <label className="block text-on-surface-variant text-sm">Name</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="Chandru"  />
          </div>
          <div className="space-y-3">
            <label className="block text-on-surface-variant text-sm">Email</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="chandru@example.com" />
          </div>
        </section>

        <section className="glass-card rounded-xl p-card-padding space-y-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Notifications</h3>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Lead alerts', active: true },
              { label: 'Daily summaries', active: false },
              { label: 'Trial reminders', active: true },
            ].map((option) => (
              <label key={option.label} className="flex items-center justify-between gap-4 p-4 rounded-3xl glass-panel">
                <span className="text-on-background font-body-md">{option.label}</span>
                <div className="relative">
                  <input type="checkbox" defaultChecked={option.active} className="sr-only" />
                  <span className="toggle-label"></span>
                </div>
              </label>
            ))}
          </div>
        </section>

        <section className="glass-card rounded-xl p-card-padding space-y-4">
          <h3 className="font-headline-md text-headline-md text-on-background">Security</h3>
          <div className="space-y-3">
            <label className="block text-on-surface-variant text-sm">Password</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" type="password" defaultValue="supersecret" />
          </div>
          <div className="space-y-3">
            <label className="block text-on-surface-variant text-sm">Two-factor Authentication</label>
            <button className="btn-ghost rounded-full px-4 py-3">Manage 2FA</button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SettingsPage;
