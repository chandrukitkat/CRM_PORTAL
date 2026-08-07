function EditLeadPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="glass-card rounded-3xl p-card-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Edit Lead</h2>
            <p className="text-on-surface-variant font-body-lg mt-2">Update opportunity details and reassign ownership quickly.</p>
          </div>
          <button className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">Save changes</button>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block text-on-surface-variant text-sm">Company name</label>
          <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="skyflinx." />

          <label className="block text-on-surface-variant text-sm">Contact person</label>
          <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="Chandru" />

          <label className="block text-on-surface-variant text-sm">Email</label>
          <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="chandru@example.com" />
        </div>

        <div className="space-y-4">
          <label className="block text-on-surface-variant text-sm">Stage</label>
          <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background">
            <option>Qualified</option>
            <option>Proposal</option>
            <option>Negotiation</option>
          </select>

          <label className="block text-on-surface-variant text-sm">Estimated value</label>
          <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" defaultValue="$930,000" />

          <label className="block text-on-surface-variant text-sm">Owner</label>
          <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background">
            <option>Marcus Johnson</option>
            <option>Elena Rodriguez</option>
            <option>Sophia Lee</option>
          </select>
        </div>
      </div>

      <div className="glass-panel-active rounded-3xl p-6">
        <h3 className="font-headline-md text-headline-md text-on-background">Opportunity Notes</h3>
        <textarea className="glass-input w-full rounded-3xl px-4 py-4 min-h-[180px] text-on-background mt-4" defaultValue="Lead is engaged in negotiations with a high confidence close date in Q3. Follow up after the next product demo." />
      </div>
    </div>
  )
}

export default EditLeadPage;
