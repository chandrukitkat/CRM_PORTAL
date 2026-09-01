import { useEffect, useState } from 'react'
import { getLeads } from '../api'

function DashboardPage() {
  const [leads, setLeads]     = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getLeads()
      .then(data => setLeads(data.results ?? data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // Compute real stats from live data
  const totalLeads = leads.length

  const pipelineValue = leads.reduce((sum, l) => {
    const raw = String(l.estimated_value ?? '').replace(/[$,\s]/g, '')
    const n = parseFloat(raw)
    return sum + (isNaN(n) ? 0 : n)
  }, 0)

  const formatValue = (v) => {
    if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`
    if (v >= 1_000)     return `$${(v / 1_000).toFixed(0)}K`
    return `$${v.toFixed(0)}`
  }

  const qualifiedCount  = leads.filter(l => l.status === 'Qualified').length
  const conversionRate  = totalLeads > 0 ? ((qualifiedCount / totalLeads) * 100).toFixed(1) : '0.0'

  // Stage funnel: map stages to a 5-step funnel
  const stageMap = { New: 0, Contacted: 1, Qualified: 2, Proposal: 3, Negotiation: 3, Closed: 4 }
  const funnelCounts = [0, 0, 0, 0, 0]
  leads.forEach(l => {
    const idx = stageMap[l.stage] ?? 0
    funnelCounts[idx]++
  })
  const maxFunnel = Math.max(...funnelCounts, 1)
  const funnelHeights = funnelCounts.map(c => Math.max(8, Math.round((c / maxFunnel) * 90)))

  // Last 3 leads for activity feed
  const recent = [...leads].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3)

  const metrics = [
    {
      title: 'Total Active Leads',
      value: loading ? '…' : totalLeads.toLocaleString(),
      trend: `${totalLeads} total`,
      icon: 'group',
      iconBg: 'bg-primary/10',
      badgeBg: 'bg-secondary-fixed/10 text-secondary-fixed',
      highlight: 'bg-primary/20',
    },
    {
      title: 'Conversion Rate',
      value: loading ? '…' : `${conversionRate}%`,
      trend: `${qualifiedCount} qualified`,
      icon: 'monitoring',
      iconBg: 'bg-secondary-fixed/10',
      badgeBg: 'bg-secondary-fixed/10 text-secondary-fixed',
      highlight: 'bg-secondary-fixed/20',
    },
    {
      title: 'Total Pipeline Value',
      value: loading ? '…' : (pipelineValue > 0 ? formatValue(pipelineValue) : '$0'),
      trend: 'from all leads',
      icon: 'attach_money',
      iconBg: 'bg-tertiary/10',
      badgeBg: 'bg-white/5 text-on-surface-variant',
      highlight: 'bg-tertiary/20',
    },
  ]

  const funnelLabels = ['Awareness', 'Interest', 'Consideration', 'Intent', 'Purchase']

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <h2 className="font-display-lg text-display-lg text-on-background">Overview</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Real-time performance metrics and pipeline health.</p>
        </div>
        <button className="glass-panel px-4 py-2 rounded-lg text-on-surface-variant hover:text-white transition-colors flex items-center gap-2 font-label-caps text-label-caps">
          <span className="material-symbols-outlined text-sm">calendar_month</span>
          Last 30 Days
          <span className="material-symbols-outlined text-sm">expand_more</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {metrics.map((metric) => (
          <div key={metric.title} className="glass-card rounded-xl p-card-padding relative overflow-hidden group">
            <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full blur-2xl group-hover:opacity-80 ${metric.highlight}`} />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={`${metric.iconBg} p-2 rounded-lg text-primary`}>
                <span className="material-symbols-outlined">{metric.icon}</span>
              </div>
              <span className={`flex items-center gap-1 font-data-mono text-data-mono ${metric.badgeBg} px-2 py-1 rounded-full text-xs`}>
                {metric.trend}
              </span>
            </div>
            <div className="relative z-10">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">{metric.title}</p>
              <h3 className="font-display-lg-mobile text-display-lg-mobile text-on-background">
                {loading ? (
                  <span className="inline-block w-20 h-8 bg-white/5 rounded animate-pulse" />
                ) : metric.value}
              </h3>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-primary/10 to-transparent opacity-50" />
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Stage donut */}
        <div className="lg:col-span-4 glass-card rounded-xl p-card-padding flex flex-col">
          <h3 className="font-headline-md text-headline-md text-on-background mb-6">Lead Sources</h3>
          <div className="flex-1 flex items-center justify-center relative min-h-[220px]">
            <div className="w-40 h-40 rounded-full border-[16px] border-surface-container-high relative shadow-[0_0_30px_rgba(99,247,255,0.1)]">
              <div className="absolute inset-0 rounded-full border-[16px] border-primary" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 50% 100%)' }} />
              <div className="absolute inset-0 rounded-full border-[16px] border-secondary-fixed" style={{ clipPath: 'polygon(50% 50%, 0 100%, 0 0, 50% 0)', transform: 'rotate(45deg)' }} />
              <div className="absolute inset-0 rounded-full border-[16px] border-tertiary" style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0)', transform: 'rotate(-45deg)' }} />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display-lg-mobile text-display-lg-mobile text-on-background">{totalLeads}</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant">Total leads</span>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-4 font-data-mono text-data-mono">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary" /> Organic</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-secondary-fixed" /> Paid Social</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-tertiary" /> Referrals</div>
          </div>
        </div>

        {/* Funnel velocity bar chart */}
        <div className="lg:col-span-8 glass-card rounded-xl p-card-padding flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-headline-md text-on-background">Conversion Funnel Velocity</h3>
            <button className="text-secondary-fixed hover:text-white transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="flex-1 flex items-end justify-between gap-2 mt-4 relative h-[250px]">
            <div className="absolute inset-0 flex flex-col justify-between z-0 pointer-events-none">
              {[0,1,2,3].map(i => <div key={i} className="border-b border-white/5 w-full h-0" />)}
            </div>
            <div className="w-full flex justify-around items-end z-10 h-full pb-6 relative">
              {funnelHeights.map((h, index) => {
                const bg = index < 2
                  ? 'from-primary-container/20 to-primary'
                  : index < 4
                    ? 'from-secondary-fixed/20 to-secondary-fixed'
                    : 'from-tertiary/20 to-tertiary'
                return (
                  <div
                    key={index}
                    className={`w-12 md:w-16 bg-gradient-to-t ${bg} rounded-t-lg shadow-[0_0_15px_rgba(224,182,255,0.2)] relative group transition-all duration-500`}
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-xs font-data-mono border border-white/10 whitespace-nowrap">
                      {funnelCounts[index]} leads
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="absolute bottom-0 w-full flex justify-around font-label-caps text-label-caps text-on-surface-variant">
              {funnelLabels.map(l => <span key={l}>{l}</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card rounded-xl overflow-hidden flex flex-col">
        <div className="p-card-padding border-b border-white/5 bg-black/10 flex justify-between items-center">
          <h3 className="font-headline-md text-headline-md text-on-background">Recent Lead Activity</h3>
          <a href="/leads" className="text-secondary-fixed hover:text-white transition-colors font-label-caps text-label-caps flex items-center gap-1">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        <div className="flex flex-col">
          {loading ? (
            [0,1,2].map(i => (
              <div key={i} className="flex items-center gap-4 p-4 border-b border-white/5">
                <div className="w-2 h-10 rounded-full bg-white/10 animate-pulse" />
                <div className="w-10 h-10 rounded-full bg-white/10 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-white/10 rounded animate-pulse w-3/4" />
                  <div className="h-2 bg-white/10 rounded animate-pulse w-1/2" />
                </div>
              </div>
            ))
          ) : recent.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant">
              No leads yet. <a href="/leads" className="text-secondary-fixed hover:underline">Add your first lead →</a>
            </div>
          ) : (
            recent.map((lead, i) => {
              const stripes = ['bg-secondary-fixed', 'bg-primary', 'bg-outline-variant']
              const icons   = ['person_add', 'mail', 'call']
              const timeAgo = lead.created_at
                ? new Date(lead.created_at).toLocaleString()
                : 'Just now'
              return (
                <div key={lead.id} className="flex items-center gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <div className={`w-2 h-10 rounded-full ${stripes[i % 3]} shadow-[0_0_10px_rgba(99,247,255,0.5)]`} />
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary-fixed">
                    <span className="material-symbols-outlined">{icons[i % 3]}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-body-md text-body-md text-on-background">
                      <span className="font-bold">{lead.name}</span> — {lead.company} ({lead.status})
                    </p>
                    <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">{timeAgo}</p>
                  </div>
                  <a
                    href={`/edit-lead/${lead.id}`}
                    className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 glass-panel rounded text-on-background text-sm hover:text-secondary-fixed"
                  >
                    View Lead
                  </a>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
