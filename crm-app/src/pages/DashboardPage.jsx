function DashboardPage() {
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {[
          {
            title: 'Total Active Leads',
            value: '2,485',
            trend: '+12.5%',
            icon: 'group',
            iconBg: 'bg-primary/10',
            badgeBg: 'bg-secondary-fixed/10 text-secondary-fixed',
            highlight: 'bg-primary/20',
          },
          {
            title: 'Avg Conversion Rate',
            value: '18.4%',
            trend: '+3.2%',
            icon: 'monitoring',
            iconBg: 'bg-secondary-fixed/10',
            badgeBg: 'bg-secondary-fixed/10 text-secondary-fixed',
            highlight: 'bg-secondary-fixed/20',
          },
          {
            title: 'Total Pipeline Value',
            value: '$1.24M',
            trend: '0.0%',
            icon: 'attach_money',
            iconBg: 'bg-tertiary/10',
            badgeBg: 'bg-white/5 text-on-surface-variant',
            highlight: 'bg-tertiary/20',
          },
        ].map((metric) => (
          <div key={metric.title} className="glass-card rounded-xl p-card-padding relative overflow-hidden group">
            <div className={`absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full blur-2xl group-hover:opacity-80 ${metric.highlight}`}></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={`${metric.iconBg} p-2 rounded-lg text-primary`}>
                <span className="material-symbols-outlined">{metric.icon}</span>
              </div>
              <span className={`flex items-center gap-1 font-data-mono text-data-mono ${metric.badgeBg} px-2 py-1 rounded-full`}>
                <span className="material-symbols-outlined text-sm">trending_up</span>
                {metric.trend}
              </span>
            </div>
            <div className="relative z-10">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">{metric.title}</p>
              <h3 className="font-display-lg-mobile text-display-lg-mobile text-on-background">{metric.value}</h3>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-primary/10 to-transparent opacity-50"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-4 glass-card rounded-xl p-card-padding flex flex-col">
          <h3 className="font-headline-md text-headline-md text-on-background mb-6">Lead Sources</h3>
          <div className="flex-1 flex items-center justify-center relative min-h-[220px]">
            <div className="w-40 h-40 rounded-full border-[16px] border-surface-container-high relative shadow-[0_0_30px_rgba(99,247,255,0.1)]">
              <div className="absolute inset-0 rounded-full border-[16px] border-primary" style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 100%, 50% 100%)' }}></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-secondary-fixed" style={{ clipPath: 'polygon(50% 50%, 0 100%, 0 0, 50% 0)', transform: 'rotate(45deg)' }}></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-tertiary" style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0)', transform: 'rotate(-45deg)' }}></div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display-lg-mobile text-display-lg-mobile text-on-background">842</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant">New this week</span>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-4 font-data-mono text-data-mono">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary"></span> Organic</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-secondary-fixed"></span> Paid Social</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-tertiary"></span> Referrals</div>
          </div>
        </div>

        <div className="lg:col-span-8 glass-card rounded-xl p-card-padding flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md text-headline-md text-on-background">Conversion Funnel Velocity</h3>
            <button className="text-secondary-fixed hover:text-white transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="flex-1 flex items-end justify-between gap-2 mt-4 relative h-[250px]">
            <div className="absolute inset-0 flex flex-col justify-between z-0 pointer-events-none">
              <div className="border-b border-white/5 w-full h-0"></div>
              <div className="border-b border-white/5 w-full h-0"></div>
              <div className="border-b border-white/5 w-full h-0"></div>
              <div className="border-b border-white/5 w-full h-0"></div>
            </div>
            <div className="w-full flex justify-around items-end z-10 h-full pb-6 relative">
              {['90%', '75%', '45%', '30%', '15%'].map((height, index) => {
                const bg = index < 2 ? 'from-primary-container/20 to-primary' : index < 4 ? 'from-secondary-fixed/20 to-secondary-fixed' : 'from-tertiary/20 to-tertiary'
                return (
                  <div key={height} className={`w-12 md:w-16 h-[${height}] bg-gradient-to-t ${bg} rounded-t-lg shadow-[0_0_15px_rgba(224,182,255,0.2)] relative group`}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-2 py-1 rounded text-xs font-data-mono border border-white/10">{height}</div>
                  </div>
                )
              })}
            </div>
            <div className="absolute bottom-0 w-full flex justify-around font-label-caps text-label-caps text-on-surface-variant">
              <span>Awareness</span>
              <span>Interest</span>
              <span>Consideration</span>
              <span>Intent</span>
              <span>Purchase</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden flex flex-col">
        <div className="p-card-padding border-b border-white/5 bg-black/10 flex justify-between items-center">
          <h3 className="font-headline-md text-headline-md text-on-background">Recent Lead Activity</h3>
          <button className="text-secondary-fixed hover:text-white transition-colors font-label-caps text-label-caps flex items-center gap-1">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="flex flex-col">
          {[
            {
              title: 'Sarah Jenkins opened proposal document.',
              subtitle: 'TechCorp Inc. • 2 mins ago',
              icon: 'mail',
              stripe: 'bg-secondary-fixed',
            },
            {
              title: 'Michael Chen booked a discovery call.',
              subtitle: 'Global Logistics • 15 mins ago',
              icon: 'call',
              stripe: 'bg-primary',
            },
            {
              title: 'New inbound lead assigned from Website Form.',
              subtitle: 'Unknown Company • 1 hour ago',
              icon: 'person_add',
              stripe: 'bg-outline-variant',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-4 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group">
              <div className={`w-2 h-10 rounded-full ${item.stripe} shadow-[0_0_10px_rgba(99,247,255,0.5)]`}></div>
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary-fixed">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div className="flex-1">
                <p className="font-body-md text-body-md text-on-background"><span className="font-bold">{item.title.split(' ')[0]}</span> {item.title.replace(item.title.split(' ')[0], '').trim()}</p>
                <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">{item.subtitle}</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 glass-panel rounded text-on-background text-sm hover:text-secondary-fixed">View Lead</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage;
