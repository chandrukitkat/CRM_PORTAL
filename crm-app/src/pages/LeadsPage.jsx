import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getLeads, deleteLead } from '../api'
import CSVManagerModal from '../components/CSVManagerModal'

function LeadsPage() {
  const [leads, setLeads]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [isCSVModalOpen, setIsCSVModalOpen] = useState(false)
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    stage: 'New', status: 'New', owner: 'Chandru',
    estimated_value: '', source: 'Website Form', notes: '',
  })
  const navigate = useNavigate()


  const loadLeads = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getLeads()
      setLeads(data.results ?? data)
    } catch (err) {
      setError('Failed to load leads: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadLeads() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/leads/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Unable to create lead')
      setForm({ name: '', company: '', email: '', phone: '', stage: 'New', status: 'New', owner: 'Chandru', estimated_value: '', source: 'Website Form', notes: '' })
      await loadLeads()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return
    try {
      await deleteLead(id)
      setLeads(prev => prev.filter(l => l.id !== id))
    } catch (err) {
      setError('Delete failed: ' + err.message)
    }
  }

  const statusClassMap = {
    New:       'bg-secondary-fixed/20 text-secondary-fixed border border-secondary-fixed/30',
    Contacted: 'bg-primary/20 text-primary border border-primary/30',
    Qualified: 'bg-secondary-container/20 text-secondary-container border border-secondary-container/30',
  }

  const filteredLeads = leads.filter(l => {
    const statusOk = statusFilter === 'all' || l.status?.toLowerCase() === statusFilter
    const sourceOk = sourceFilter === 'all' || l.source?.toLowerCase().includes(sourceFilter)
    return statusOk && sourceOk
  })

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">
            Lead Hub
            {!loading && (
              <span className="ml-3 text-sm font-data-mono text-secondary-fixed bg-secondary-fixed/10 px-2 py-0.5 rounded-full">
                {filteredLeads.length} leads
              </span>
            )}
          </h2>
          <p className="text-on-surface-variant font-body-lg">Manage and track your high-value prospects.</p>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          {/* Status filter */}
          <div className="relative group">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="appearance-none bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:border-secondary-container backdrop-blur-md font-data-mono text-data-mono cursor-pointer hover:bg-white/10 transition-colors"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
          </div>

          {/* Source filter */}
          <div className="relative group">
            <select
              value={sourceFilter}
              onChange={e => setSourceFilter(e.target.value)}
              className="appearance-none bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:border-secondary-container backdrop-blur-md font-data-mono text-data-mono cursor-pointer hover:bg-white/10 transition-colors"
            >
              <option value="all">All Sources</option>
              <option value="website">Website Form</option>
              <option value="referral">Referral</option>
              <option value="paid">Paid Campaign</option>
              <option value="outbound">Outbound Email</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
          </div>

          <button
            onClick={() => setIsCSVModalOpen(true)}
            className="bg-secondary-fixed/20 border border-secondary-fixed/30 text-secondary-fixed rounded-lg py-2 px-4 hover:bg-secondary-fixed/30 transition-colors flex items-center gap-2 backdrop-blur-md font-semibold"
          >
            <span className="material-symbols-outlined text-sm">csv</span>
            <span className="font-data-mono text-data-mono">Import / Export CSV</span>
          </button>

          <button
            onClick={loadLeads}
            className="bg-surface-container/20 border border-white/10 text-on-surface rounded-lg py-2 px-4 hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-md"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            <span className="font-data-mono text-data-mono">Refresh</span>
          </button>
        </div>
      </div>


      {/* Add Lead Form */}
      <form onSubmit={handleSubmit} className="mb-8 glass-card rounded-xl p-card-padding space-y-4">
        <h3 className="font-headline-md text-headline-md text-on-surface">Add a lead</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Company" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} required />
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Estimated Value (e.g. $50,000)" value={form.estimated_value} onChange={e => setForm({ ...form, estimated_value: e.target.value })} />
          <input className="glass-input rounded-lg px-4 py-3" placeholder="Owner" value={form.owner} onChange={e => setForm({ ...form, owner: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select className="glass-input rounded-lg px-4 py-3 bg-surface-container/10 border border-white/10" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option>New</option>
            <option>Contacted</option>
            <option>Qualified</option>
          </select>
          <select className="glass-input rounded-lg px-4 py-3 bg-surface-container/10 border border-white/10" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
            <option>Website Form</option>
            <option>Paid Campaign</option>
            <option>Referral</option>
            <option>Outbound Email</option>
          </select>
        </div>
        <textarea className="glass-input w-full rounded-lg px-4 py-3 min-h-[80px]" placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <div className="flex items-center gap-4">
          <button className="btn-primary rounded-full px-6 py-3 text-sm font-semibold" type="submit">Save Lead</button>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
      </form>

      {/* Loading state */}
      {loading && (
        <div className="flex items-center gap-3 text-on-surface-variant mb-6">
          <span className="material-symbols-outlined animate-spin text-secondary-fixed">progress_activity</span>
          Loading leads…
        </div>
      )}

      {/* Lead Cards */}
      {!loading && filteredLeads.length === 0 && (
        <div className="glass-card rounded-xl p-12 text-center text-on-surface-variant">
          <span className="material-symbols-outlined text-5xl mb-4 block text-secondary-fixed/40">person_search</span>
          <p className="font-headline-md text-headline-md">No leads found</p>
          <p className="text-sm mt-2">Try adjusting your filters or add a new lead above.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLeads.map(lead => (
          <div
            key={lead.id}
            className={`glass-card rounded-xl p-card-padding flex flex-col h-full relative overflow-hidden group ${
              lead.status === 'New' ? 'status-stripe-new'
              : lead.status === 'Contacted' ? 'status-stripe-contacted'
              : 'status-stripe-qualified'
            }`}
          >
            {/* Action buttons */}
            <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
              <button
                onClick={() => navigate(`/edit-lead/${lead.id}`)}
                className="text-on-surface-variant hover:text-secondary-fixed bg-black/40 rounded-lg p-1.5 transition-colors"
                title="Edit lead"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
              </button>
              <button
                onClick={() => handleDelete(lead.id)}
                className="text-on-surface-variant hover:text-red-400 bg-black/40 rounded-lg p-1.5 transition-colors"
                title="Delete lead"
              >
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary-fixed font-headline-md">
                  {lead.name?.charAt(0) || 'L'}
                </div>
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface text-lg">{lead.name}</h3>
                  <p className="text-on-surface-variant font-data-mono text-data-mono text-xs">{lead.company}</p>
                </div>
              </div>
            </div>

            {lead.email && (
              <p className="text-on-surface-variant text-xs mb-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">mail</span>
                {lead.email}
              </p>
            )}
            {lead.phone && (
              <p className="text-on-surface-variant text-xs mb-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">call</span>
                {lead.phone}
              </p>
            )}

            <div className="mt-auto pt-4 border-t border-white/5">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-on-surface-variant text-xs mb-1">Estimated Value</p>
                  <p className="font-data-mono text-data-mono text-primary text-lg">{lead.estimated_value || '—'}</p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClassMap[lead.status] || statusClassMap.New}`}>
                  {lead.status || 'New'}
                </span>
              </div>
              {lead.owner && (
                <p className="text-on-surface-variant text-xs mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">person</span>
                  {lead.owner}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>



      <CSVManagerModal
        isOpen={isCSVModalOpen}
        onClose={() => setIsCSVModalOpen(false)}
        onImportSuccess={() => loadLeads()}
        existingLeads={leads}
      />
    </div>
  )
}



export default LeadsPage
