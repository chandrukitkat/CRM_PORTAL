function AddLeadPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="glass-card rounded-3xl p-card-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Add New Lead</h2>
            <p className="text-on-surface-variant font-body-lg mt-2">Capture new lead information and assign a pipeline owner with confidence.</p>
          </div>
          <button className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">Save Lead</button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <section className="glass-panel-active rounded-3xl p-6 space-y-5">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-background">Lead Details</h3>
            <p className="text-on-surface-variant text-sm mt-2">Set the status and ownership for your new prospect.</p>
          </div>
          <div className="space-y-4">
            <label className="block text-on-surface-variant text-sm">Company name</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="ACME Corp" />
            <label className="block text-on-surface-variant text-sm">Contact person</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="Avery Johnson" />
            <label className="block text-on-surface-variant text-sm">Email address</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="avery@acme.com" />
          </div>
        </section>

        <section className="xl:col-span-2 glass-card rounded-3xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-on-surface-variant text-sm">Lead source</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background">
                <option>Website Form</option>
                <option>Paid Campaign</option>
                <option>Referral</option>
                <option>Outbound Email</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="block text-on-surface-variant text-sm">Assigned owner</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background">
                <option>Jordan Blake</option>
                <option>Elena Rodriguez</option>
                <option>Marcus Johnson</option>
                <option>Sophia Lee</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-on-surface-variant text-sm">Stage</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background">
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Proposal</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="block text-on-surface-variant text-sm">Estimated value</label>
              <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="$120,000" />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-on-surface-variant text-sm">Notes</label>
            <textarea className="glass-input w-full rounded-3xl px-4 py-4 min-h-[180px] text-on-background" placeholder="Add context about the opportunity, next steps, and lead priorities." />
          </div>
        </section>
      </div>
    </div>
  )
}

export default AddLeadPage;
