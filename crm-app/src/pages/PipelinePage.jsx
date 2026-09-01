import { useEffect, useState } from 'react'
import { getLeads } from '../api'

const STAGE_ORDER  = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Closed']
const STAGE_COLORS = {
  New:         'bg-secondary-fixed',
  Contacted:   'bg-primary',
  Qualified:   'bg-tertiary',
  Proposal:    'bg-secondary-container',
  Negotiation: 'bg-outline-variant',
  Closed:      'bg-white/20',
}

function parseMoney(v) {
  const n = parseFloat(String(v ?? '').replace(/[$,\s]/g, ''))
  return isNaN(n) ? 0 : n
}

function formatMoney(v) {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`
  return `$${v.toFixed(0)}`
}

function PipelinePage() {
  const [leads, setLeads]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    getLeads()
      .then(data => setLeads(data.results ?? data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // Compute stage distribution
  const stageData = STAGE_ORDER.map(stage => {
    const inStage = leads.filter(l => l.stage === stage)
    const count   = inStage.length
    const value   = inStage.reduce((s, l) => s + parseMoney(l.estimated_value), 0)
    return { stage, count, value: count > 0 ? formatMoney(value) : '$0', color: STAGE_COLORS[stage] }
  }).filter(s => s.count > 0 || STAGE_ORDER.indexOf(s.stage) < 3) // always show first 3 stages

  const totalValue = leads.reduce((s, l) => s + parseMoney(l.estimated_value), 0)

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Pipeline</h2>
          <p className="text-on-surface-variant font-body-lg mt-2">An interactive view of your sales funnel and opportunity distribution.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => { setLoading(true); getLeads().then(d => setLeads(d.results ?? d)).catch(e => setError(e.message)).finally(() => setLoading(false)) }}
            className="glass-panel px-4 py-2 rounded-lg font-label-caps text-label-caps text-on-surface-variant hover:text-white transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            Refresh Data
          </button>
        </div>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter">
        {/* Stage distribution */}
        <section className="xl:col-span-7 glass-card rounded-xl p-card-padding overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-background">Stage Distribution</h3>
              <p className="text-on-surface-variant text-sm">Current count and opportunity value by stage.</p>
            </div>
            <div className="font-data-mono text-data-mono text-secondary-fixed text-sm">
              Total: {formatMoney(totalValue)}
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[0,1,2,3].map(i => (
                <div key={i} className="glass-panel rounded-3xl p-5 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-24 mb-2" />
                  <div className="h-8 bg-white/10 rounded w-12" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {stageData.map(item => (
                <div key={item.stage} className="glass-panel rounded-3xl p-5 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${item.color}`} />
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant">{item.stage}</p>
                      <p className="text-on-background font-display-lg-mobile text-display-lg-mobile mt-1">{item.count}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-label-caps text-label-caps text-on-surface-variant">Est. value</p>
                    <p className={`font-body-lg ${item.color.replace('bg-', 'text-')} mt-1`}>{item.value}</p>
                  </div>
                </div>
              ))}
              {leads.length === 0 && (
                <div className="text-center text-on-surface-variant py-8">
                  No leads in pipeline yet. <a href="/leads" className="text-secondary-fixed hover:underline">Add leads →</a>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Pipeline Actions */}
        <section className="xl:col-span-5 glass-panel-active rounded-xl p-card-padding flex flex-col gap-6">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Pipeline Actions</h3>
            <p className="text-on-surface-variant text-sm mt-2">Quick actions for moving deals forward.</p>
          </div>
          {[
            { title: 'Create Opportunity', description: 'Add a new deal to the pipeline instantly.', icon: 'add_circle', href: '/add-lead' },
            { title: 'View All Leads',     description: 'Browse and manage your lead list.',           icon: 'list',        href: '/leads' },
            { title: 'Score Deal',         description: 'Apply health scores to active opportunities.', icon: 'analytics',   href: '/analytics' },
          ].map(item => (
            <a key={item.title} href={item.href} className="glass-panel rounded-3xl p-5 text-left w-full flex items-center gap-4 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-secondary-fixed">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-background font-semibold">{item.title}</p>
                <p className="text-on-surface-variant text-sm mt-1">{item.description}</p>
              </div>
            </a>
          ))}

          <div className="glass-card rounded-3xl p-5 bg-surface-container-high/70 border border-white/10">
            <p className="font-headline-md text-headline-md text-on-background">Pipeline Summary</p>
            <p className="text-on-surface-variant text-sm mt-3">
              {loading ? 'Loading…' : `${leads.length} total leads • ${formatMoney(totalValue)} pipeline value`}
            </p>
            <div className="mt-5 h-3 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-secondary-fixed transition-all duration-700"
                style={{ width: leads.length > 0 ? `${Math.min(100, (leads.filter(l => l.stage === 'Closed').length / leads.length) * 100 + 10)}%` : '10%' }}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default PipelinePage
