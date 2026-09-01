import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createLead } from '../api'

function AddLeadPage() {
  const navigate = useNavigate()
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    source: 'Website Form',
    owner: 'Chandru',
    stage: 'New',
    status: 'New',
    estimated_value: '',
    notes: '',
  })

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await createLead(form)
      navigate('/leads')
    } catch (err) {
      setError('Failed to save lead: ' + err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8">
      <div className="glass-card rounded-3xl p-card-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Add New Lead</h2>
            <p className="text-on-surface-variant font-body-lg mt-2">Capture new lead information and assign a pipeline owner with confidence.</p>
          </div>
          <div className="flex items-center gap-3">
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="button"
              onClick={() => navigate('/leads')}
              className="glass-panel rounded-full px-6 py-3 text-sm font-semibold text-on-surface-variant hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary rounded-full px-6 py-3 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {saving && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
              Save Lead
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Contact details */}
        <section className="glass-panel-active rounded-3xl p-6 space-y-5">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-background">Contact Details</h3>
            <p className="text-on-surface-variant text-sm mt-2">Primary information for this prospect.</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-on-surface-variant text-sm mb-1">Full name *</label>
              <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="e.g. Chandru K" value={form.name} onChange={set('name')} required />
            </div>
            <div>
              <label className="block text-on-surface-variant text-sm mb-1">Company name *</label>
              <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="e.g. Skyflinx" value={form.company} onChange={set('company')} required />
            </div>
            <div>
              <label className="block text-on-surface-variant text-sm mb-1">Email address *</label>
              <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" type="email" placeholder="chandru@example.com" value={form.email} onChange={set('email')} required />
            </div>
            <div>
              <label className="block text-on-surface-variant text-sm mb-1">Phone</label>
              <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} />
            </div>
          </div>
        </section>

        {/* Right: Lead metadata */}
        <section className="xl:col-span-2 glass-card rounded-3xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-on-surface-variant text-sm">Lead source</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.source} onChange={set('source')}>
                <option>Website Form</option>
                <option>Paid Campaign</option>
                <option>Referral</option>
                <option>Outbound Email</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-on-surface-variant text-sm">Assigned owner</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.owner} onChange={set('owner')}>
                <option>Chandru</option>
                <option>Gokul</option>
                <option>Mathan</option>
                <option>Siva</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-on-surface-variant text-sm">Stage</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.stage} onChange={set('stage')}>
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Proposal</option>
                <option>Negotiation</option>
                <option>Closed</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-on-surface-variant text-sm">Status</label>
              <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.status} onChange={set('status')}>
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-on-surface-variant text-sm">Estimated value</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="e.g. $120,000" value={form.estimated_value} onChange={set('estimated_value')} />
          </div>

          <div className="space-y-2">
            <label className="block text-on-surface-variant text-sm">Notes</label>
            <textarea
              className="glass-input w-full rounded-3xl px-4 py-4 min-h-[140px] text-on-background"
              placeholder="Add context about the opportunity, next steps, and lead priorities."
              value={form.notes}
              onChange={set('notes')}
            />
          </div>
        </section>
      </div>
    </form>
  )
}

export default AddLeadPage
