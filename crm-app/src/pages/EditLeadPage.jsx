import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getLead, updateLead, deleteLead } from '../api'

function EditLeadPage() {
  const { id }         = useParams()
  const navigate       = useNavigate()
  const [saving, setSaving]   = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    source: 'Website Form', owner: '', stage: 'New',
    status: 'New', estimated_value: '', notes: '',
  })

  useEffect(() => {
    if (!id) { navigate('/leads'); return }
    getLead(id)
      .then(data => {
        setForm({
          name:            data.name            ?? '',
          company:         data.company         ?? '',
          email:           data.email           ?? '',
          phone:           data.phone           ?? '',
          source:          data.source          ?? 'Website Form',
          owner:           data.owner           ?? '',
          stage:           data.stage           ?? 'New',
          status:          data.status          ?? 'New',
          estimated_value: data.estimated_value ?? '',
          notes:           data.notes           ?? '',
        })
      })
      .catch(err => setError('Could not load lead: ' + err.message))
      .finally(() => setLoading(false))
  }, [id, navigate])

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await updateLead(id, form)
      navigate('/leads')
    } catch (err) {
      setError('Failed to save: ' + err.message)
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Delete this lead permanently?')) return
    try {
      await deleteLead(id)
      navigate('/leads')
    } catch (err) {
      setError('Delete failed: ' + err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-on-surface-variant p-8">
        <span className="material-symbols-outlined animate-spin text-secondary-fixed">progress_activity</span>
        Loading lead…
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="glass-card rounded-3xl p-card-padding">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">Edit Lead</h2>
            <p className="text-on-surface-variant font-body-lg mt-2">
              Update opportunity details for <span className="text-secondary-fixed font-semibold">{form.name || 'this lead'}</span>.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-red-400 border border-red-400/30 hover:bg-red-400/10 transition-colors flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">delete</span>
              Delete
            </button>
            <button
              type="button"
              onClick={() => navigate('/leads')}
              className="glass-panel rounded-full px-5 py-2.5 text-sm font-semibold text-on-surface-variant hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {saving && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Form body */}
      <div className="glass-card rounded-3xl p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1 */}
        <div className="space-y-4">
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Full name *</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" value={form.name} onChange={set('name')} required />
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Company name *</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" value={form.company} onChange={set('company')} required />
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Email *</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" type="email" value={form.email} onChange={set('email')} required />
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Phone</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" value={form.phone} onChange={set('phone')} />
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Stage</label>
            <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.stage} onChange={set('stage')}>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
              <option>Proposal</option>
              <option>Negotiation</option>
              <option>Closed</option>
            </select>
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Status</label>
            <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.status} onChange={set('status')}>
              <option>New</option>
              <option>Contacted</option>
              <option>Qualified</option>
            </select>
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Estimated value</label>
            <input className="glass-input w-full rounded-2xl px-4 py-3 text-on-background" placeholder="$120,000" value={form.estimated_value} onChange={set('estimated_value')} />
          </div>
          <div>
            <label className="block text-on-surface-variant text-sm mb-1">Owner</label>
            <select className="glass-input w-full rounded-2xl px-4 py-3 bg-surface-container/10 border border-white/10 text-on-background" value={form.owner} onChange={set('owner')}>
              <option>Chandru</option>
              <option>Gokul</option>
              <option>Mathan</option>
              <option>Siva</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="glass-panel-active rounded-3xl p-6">
        <h3 className="font-headline-md text-headline-md text-on-background mb-4">Opportunity Notes</h3>
        <textarea
          className="glass-input w-full rounded-3xl px-4 py-4 min-h-[160px] text-on-background"
          placeholder="Add context, next steps, and lead priorities."
          value={form.notes}
          onChange={set('notes')}
        />
      </div>
    </form>
  )
}

export default EditLeadPage
