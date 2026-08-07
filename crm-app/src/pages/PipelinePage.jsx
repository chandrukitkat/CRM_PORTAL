function PipelinePage() {
  const pipeline = [
    { stage: 'Lead In', count: 87, value: '$382K', color: 'bg-secondary-fixed' },
    { stage: 'Qualified', count: 58, value: '$286K', color: 'bg-primary' },
    { stage: 'Proposal', count: 32, value: '$167K', color: 'bg-tertiary' },
    { stage: 'Negotiation', count: 18, value: '$96K', color: 'bg-secondary-container' },
    { stage: 'Closed', count: 9, value: '$82K', color: 'bg-white/20 text-on-surface' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Pipeline</h2>
          <p className="text-on-surface-variant font-body-lg mt-2">An interactive view of your sales funnel and opportunity distribution.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="glass-panel px-4 py-2 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:text-white transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span>
            Export Report
          </button>
          <button className="glass-panel px-4 py-2 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:text-white transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">refresh</span>
            Refresh Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter">
        <section className="xl:col-span-7 glass-card rounded-xl p-card-padding overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-background">Stage Distribution</h3>
              <p className="text-on-surface-variant text-sm">Current count and opportunity value by stage.</p>
            </div>
            <button className="text-secondary-fixed hover:text-white transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {pipeline.map((item) => (
              <div key={item.stage} className="glass-panel rounded-3xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant">{item.stage}</p>
                  <p className="text-on-background font-display-lg-mobile text-display-lg-mobile mt-2">{item.count}</p>
                </div>
                <div className="text-right">
                  <p className="font-label-caps text-label-caps text-on-surface-variant">Est. value</p>
                  <p className={`font-body-lg ${item.color} mt-2`}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xl:col-span-5 glass-panel-active rounded-xl p-card-padding flex flex-col gap-6">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Pipeline Actions</h3>
            <p className="text-on-surface-variant text-sm mt-2">Quick actions for moving deals forward.</p>
          </div>
          {[
            { title: 'Create Opportunity', description: 'Add a new deal to the pipeline instantly.', icon: 'add_circle' },
            { title: 'Set Follow-up', description: 'Schedule next contact or demo session.', icon: 'schedule' },
            { title: 'Score Deal', description: 'Apply health scores to active opportunities.', icon: 'analytics' },
          ].map((item) => (
            <button key={item.title} className="glass-panel rounded-3xl p-5 text-left w-full flex items-center gap-4 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-secondary-fixed">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-background font-semibold">{item.title}</p>
                <p className="text-on-surface-variant text-sm mt-1">{item.description}</p>
              </div>
            </button>
          ))}
          <div className="glass-card rounded-3xl p-5 bg-surface-container-high/70 border border-white/10">
            <p className="font-headline-md text-headline-md text-on-background">Forecast Accuracy</p>
            <p className="text-on-surface-variant text-sm mt-3">The next quarter is projected at a 92% confidence interval based on current engagements.</p>
            <div className="mt-5 h-3 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-4/5 bg-secondary-fixed"></div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default PipelinePage;
