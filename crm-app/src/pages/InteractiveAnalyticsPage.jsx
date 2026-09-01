function InteractiveAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-3xl glass-card p-card-padding">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_left,_rgba(157,78,221,0.25),_transparent_30%)]"></div>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_right,_rgba(0,244,254,0.18),_transparent_30%)]"></div>
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row justify-between gap-6 items-start lg:items-end">
            <div>
              <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Interactive Analytics</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">Engage the dashboard with live insights, motion, and scenario modeling.</p>
            </div>
            <button className="glass-panel px-4 py-2 rounded-lg text-on-surface-variant hover:text-white transition-colors font-label-caps text-label-caps flex items-center gap-2">
              <span className="material-symbols-outlined">play_circle</span>
              Launch Mode
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="glass-card rounded-3xl p-6">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-3">Live Conversions</p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-background">72%</p>
              <p className="text-on-surface-variant mt-3 text-sm">Conversions have improved by 8.1% in the last 24 hours.</p>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-3">Active Scenarios</p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-background">4</p>
              <p className="text-on-surface-variant mt-3 text-sm">Scenario decks running in parallel across pipeline stages.</p>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-3">Sentiment Index</p>
              <p className="font-display-lg-mobile text-display-lg-mobile text-on-background">+0.82</p>
              <p className="text-on-surface-variant mt-3 text-sm">Audience sentiment remains strongly positive across inbound channels.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter">
        <section className="xl:col-span-8 glass-card rounded-xl p-card-padding relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary-fixed to-primary opacity-30"></div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-background">Scenario Simulator</h3>
                <p className="text-on-surface-variant text-sm">Preview the next wave of lead conversions under multiple velocity curves.</p>
              </div>
              <button className="font-label-caps text-label-caps text-secondary-fixed hover:text-white transition-colors">View details</button>
            </div>
            <div className="h-[320px] rounded-3xl bg-surface-container-high overflow-hidden relative">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(99,247,255,0.1),transparent_40%)]"></div>
              <div className="absolute inset-0 flex items-end justify-between p-6">
                {['95%', '77%', '54%', '38%', '22%'].map((height) => (
                  <div key={height} className="w-10 md:w-14 rounded-t-3xl bg-gradient-to-t from-secondary-fixed to-transparent shadow-[0_0_20px_rgba(99,247,255,0.2)]" style={{ height }}></div>
                ))}
              </div>
              <div className="absolute bottom-2 left-5 right-5 flex justify-between text-xs text-on-surface-variant">
                <span>Q1</span>
                <span>Q2</span>
                <span>Q3</span>
                <span>Q4</span>
                <span>Q5</span>
              </div>
            </div>
          </div>
        </section>

        <section className="xl:col-span-4 glass-panel-active rounded-xl p-card-padding flex flex-col gap-6">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Interactive Actions</h3>
            <p className="text-on-surface-variant text-sm mt-2">Control the dashboard with contextual toggles and filters.</p>
          </div>
          <button className="glass-panel rounded-3xl px-4 py-4 text-left w-full">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-body-md text-body-md text-on-background font-semibold">Heatmap Overlay</p>
                <p className="text-on-surface-variant text-sm mt-1">Apply a granular reach map to all lead segments.</p>
              </div>
              <span className="material-symbols-outlined">toggle_on</span>
            </div>
          </button>
          <button className="glass-panel rounded-3xl px-4 py-4 text-left w-full">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-body-md text-body-md text-on-background font-semibold">Realtime Sync</p>
                <p className="text-on-surface-variant text-sm mt-1">Enable live updates for every active pipeline.</p>
              </div>
              <span className="material-symbols-outlined">toggle_off</span>
            </div>
          </button>
          <button className="glass-panel rounded-3xl px-4 py-4 text-left w-full">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-body-md text-body-md text-on-background font-semibold">Scenario Presets</p>
                <p className="text-on-surface-variant text-sm mt-1">Load custom simulation decks in one click.</p>
              </div>
              <span className="material-symbols-outlined">folder_open</span>
            </div>
          </button>
        </section>
      </div>
    </div>
  )
}

export default InteractiveAnalyticsPage;
