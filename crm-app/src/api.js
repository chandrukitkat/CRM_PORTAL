// Centralised API helpers for the CRM Django REST backend.
// Vite proxies all /api/* calls → http://127.0.0.1:8000

const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => res.statusText)
    throw new Error(detail || `HTTP ${res.status}`)
  }
  if (res.status === 204) return null
  return res.json()
}

export const getLeads    = ()         => request('/leads/')
export const getLead     = (id)       => request(`/leads/${id}/`)
export const createLead  = (data)     => request('/leads/', { method: 'POST', body: JSON.stringify(data) })
export const createBulkLeads = (dataArray) => request('/leads/', { method: 'POST', body: JSON.stringify(dataArray) })
export const updateLead  = (id, data) => request(`/leads/${id}/`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteLead  = (id)       => request(`/leads/${id}/`, { method: 'DELETE' })
export const deleteAllLeads = ()      => request('/leads/bulk-delete/', { method: 'DELETE' })
export const sendAIChatMessage = (prompt, context = {}) => request('/ai-chat/', { method: 'POST', body: JSON.stringify({ prompt, context }) })


