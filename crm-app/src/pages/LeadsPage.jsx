function LeadsPage() {
  const leads = [
    { name: 'Acme Corp', owner: 'Elena Rodriguez', value: '$125,000', status: 'New', statusClass: 'bg-secondary-fixed/20 text-secondary-fixed border border-secondary-fixed/30' },
    { name: 'Globex Inc.', owner: 'Marcus Johnson', value: '$85,500', status: 'Contacted', statusClass: 'bg-primary/20 text-primary border border-primary/30' },
    { name: 'Stark Industries', owner: 'Tony S.', value: '$4.5M', status: 'Qualified', statusClass: 'bg-secondary-container/20 text-secondary-container border border-secondary-container/30' },
    { name: 'Wayne Ent.', owner: 'Bruce W.', value: '$950,000', status: 'New', statusClass: 'bg-secondary-fixed/20 text-secondary-fixed border border-secondary-fixed/30' },
  ]

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">Lead Hub</h2>
          <p className="text-on-surface-variant font-body-lg">Manage and track your high-value prospects.</p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className="relative group">
            <select className="appearance-none bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:border-secondary-container backdrop-blur-md font-data-mono text-data-mono cursor-pointer hover:bg-white/10 transition-colors">
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant group-hover:text-secondary-fixed transition-colors">expand_more</span>
          </div>
          <div className="relative group">
            <select className="appearance-none bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:border-secondary-container backdrop-blur-md font-data-mono text-data-mono cursor-pointer hover:bg-white/10 transition-colors">
              <option value="all">All Sources</option>
              <option value="inbound">Inbound</option>
              <option value="outbound">Outbound</option>
              <option value="referral">Referral</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant group-hover:text-secondary-fixed transition-colors">expand_more</span>
          </div>
          <button className="bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 px-4 hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-md">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            <span className="font-data-mono text-data-mono">More Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leads.map((lead) => (
          <div key={lead.name} className={`glass-card rounded-xl p-card-padding flex flex-col h-full relative overflow-hidden group ${lead.status === 'New' ? 'status-stripe-new' : lead.status === 'Contacted' ? 'status-stripe-contacted' : 'status-stripe-qualified'}`}>
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="text-on-surface-variant hover:text-secondary-container">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary-fixed font-headline-md">
                  {lead.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface text-lg">{lead.name}</h3>
                  <p className="text-on-surface-variant font-data-mono text-data-mono text-xs">{lead.owner}</p>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-4 border-t border-white/5">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-on-surface-variant text-xs mb-1">Estimated Value</p>
                  <p className="font-data-mono text-data-mono text-primary text-lg">{lead.value}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${lead.statusClass}`}>
                  {lead.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button className="px-6 py-2 rounded-lg border border-white/20 text-on-surface hover:bg-white/10 transition-colors backdrop-blur-sm font-label-caps text-label-caps">
          Load More Leads
        </button>
      </div>
    </div>
  )
}

export default LeadsPage;
