function AnalyticsPage() {

  const metrics = [

    { label: 'Pipeline Growth', value: '32%', icon: 'insights', accent: 'text-secondary-fixed' },

    { label: 'Win Rate', value: '48%', icon: 'task_alt', accent: 'text-primary' },

    { label: 'Sales Velocity', value: '1.8x', icon: 'speed', accent: 'text-tertiary' },

  ]



  return (

    <div className="space-y-8">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">

        <div>

          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Analytics</h2>

          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Track the health of your lead engine and conversion funnel.</p>

        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">

          <button className="glass-panel px-4 py-2 rounded-lg text-on-surface-variant hover:text-white transition-colors font-label-caps text-label-caps flex items-center gap-2">

            <span className="material-symbols-outlined text-sm">calendar_month</span>

            Last 30 Days

          </button>

          <button className="glass-panel px-4 py-2 rounded-lg text-on-surface-variant hover:text-white transition-colors font-label-caps text-label-caps flex items-center gap-2">

            <span className="material-symbols-outlined text-sm">share</span>

            Share Report

          </button>

        </div>

      </div>



      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {metrics.map((metric) => (

          <div key={metric.label} className="glass-card rounded-xl p-card-padding relative overflow-hidden group">

            <div className="flex items-center justify-between mb-4 relative z-10">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-lg glass-panel flex items-center justify-center text-secondary-fixed">

                  <span className="material-symbols-outlined">{metric.icon}</span>

                </div>

                <div>

                  <p className="font-label-caps text-label-caps text-on-surface-variant">{metric.label}</p>

                  <p className={`font-display-lg-mobile text-display-lg-mobile ${metric.accent}`}>{metric.value}</p>

                </div>

              </div>

            </div>

            <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-secondary-fixed via-primary to-tertiary opacity-20"></div>

          </div>

        ))}

      </div>



      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

        <section className="lg:col-span-7 glass-card rounded-xl p-card-padding flex flex-col overflow-hidden">

          <div className="flex justify-between items-center mb-6">

            <div>

              <h3 className="font-headline-md text-headline-md text-on-background">Funnel Performance</h3>

              <p className="text-on-surface-variant text-sm">The momentum across stages for qualified opportunities.</p>

            </div>

            <button className="text-secondary-fixed hover:text-white transition-colors">

              <span className="material-symbols-outlined">more_horiz</span>

            </button>

          </div>

          <div className="relative flex-1 min-h-[280px]">

            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_rgba(99,247,255,0.25),_transparent_38%)]"></div>

            <div className="absolute inset-0 flex flex-col justify-between z-10 pointer-events-none">

              {[0, 1, 2, 3].map((i) => (

                <div key={i} className="border-b border-white/5 w-full"></div>

              ))}

            </div>

            <div className="relative z-10 flex h-full items-end justify-between gap-3 px-2 pb-6">

              {[80, 62, 47, 30, 18].map((value, index) => (

                <div key={value} className={`w-10 md:w-14 rounded-t-3xl shadow-[0_0_15px_rgba(99,247,255,0.15)] ${index < 2 ? 'bg-primary' : index < 4 ? 'bg-secondary-fixed' : 'bg-tertiary'}`} style={{ height: `${value}%` }}></div>

              ))}

            </div>

            <div className="absolute bottom-0 left-0 w-full flex justify-around px-2 pb-2 text-label-caps text-on-surface-variant text-xs">

              <span>Awareness</span>

              <span>Interest</span>

              <span>Consideration</span>

              <span>Intent</span>

              <span>Purchase</span>

            </div>

          </div>

        </section>



        <section className="lg:col-span-5 glass-panel-active rounded-xl p-card-padding flex flex-col gap-6">

          <div>

            <h3 className="font-headline-md text-headline-md text-on-surface">Trend Signals</h3>

            <p className="text-on-surface-variant text-sm mt-2">High-value alerts and emerging patterns from the AI pipeline.</p>

          </div>

          <div className="space-y-4">

            {[

              { title: 'Retention signal', description: 'High onboarding velocity for enterprise accounts.', color: 'bg-secondary-fixed' },

              { title: 'Churn alert', description: 'Decrease in response rate from one major account.', color: 'bg-tertiary' },

              { title: 'Opportunity fever', description: 'Multiple leads ready to close within 48 hrs.', color: 'bg-primary' },

            ].map((item) => (

              <div key={item.title} className="glass-card rounded-3xl p-5 border border-white/10">

                <div className="flex items-center justify-between gap-4 mb-3">

                  <div>

                    <p className="font-body-md text-body-md text-on-background font-semibold">{item.title}</p>

                    <p className="text-on-surface-variant text-sm">{item.description}</p>

                  </div>

                  <span className={`${item.color} w-3 h-3 rounded-full`}></span>

                </div>

                <div className="h-1 rounded-full bg-white/10 overflow-hidden">

                  <div className={`${item.color} h-full w-[65%]`}></div>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

    </div>

  )

}



export default AnalyticsPage;

