// Utility functions for CSV parsing, generation, and file download in React

export const SAMPLE_CSV_CONTENT = `name,company,email,phone,stage,status,owner,estimated_value,source,notes
"Apex Superstore #101","Apex Retail Group","manager.101@apexretail.com","+1 555-0191","Discovery","New","Chandru","$150,000","Website Form","Chain of 15 retail outlets in North Region. Requesting Enterprise plan."
"TechMart Flagship Store","TechMart Inc","contact@techmart.io","+1 555-0192","Proposal","Contacted","Sarah Jenkins","$85,000","Paid Campaign","High-volume electronics store interested in CRM analytics integration."
"Metro Supermarket Central","Metro Retail Systems","info@metrosupermarket.com","+1 555-0193","Negotiation","Qualified","Alex Rivera","$220,000","Referral","Needs multi-location inventory & lead tracking for 8 stores."
"Urban Outfitters Outlet #4","Urban Apparel LLC","procurement@urbanapparel.co","+1 555-0194","New","New","Chandru","$45,000","Website Form","Single franchise store expanding to 3 new locations next quarter."
"GreenGrocer Fresh Market","GreenGrocer Organics","sales@greengrocer.org","+1 555-0195","Proposal","Contacted","Sarah Jenkins","$62,000","Outbound Email","Organic food chain evaluating POS and CRM synchronization."
"MegaBytes Electronics Mart","MegaBytes Retail Corp","admin@megabytes.com","+1 555-0196","Closed Won","Qualified","Chandru","$310,000","Trade Show","Enterprise deal signed for 25 store locations across 4 states."
"Horizon Department Store","Horizon Retail Group","store.mgr@horizonretail.net","+1 555-0197","Discovery","New","Alex Rivera","$95,000","Paid Campaign","Department store interested in customer loyalty pipeline."
"City Center Pharmacy & Store","City Center Health","lead@citycenterhealth.com","+1 555-0198","Negotiation","Contacted","Sarah Jenkins","$130,000","Referral","Pharmacy retail chain requesting custom automated email workflows."
"Nordic Home Depot #12","Nordic Furnishings","business@nordichome.com","+1 555-0199","New","New","Chandru","$78,000","Website Form","Home decor retail store inquiring about bulk customer data management."
"Apex Superstore #102","Apex Retail Group","manager.102@apexretail.com","+1 555-0200","Proposal","Qualified","Alex Rivera","$165,000","Website Form","Second branch location under Apex Retail Group umbrella."`

/**
 * Parses CSV string into an array of objects.
 * Supports quoted fields containing commas, double quotes, and line breaks.
 */
export function parseCSV(csvString) {
  if (!csvString || !csvString.trim()) return []

  const lines = []
  let row = []
  let cell = ''
  let insideQuote = false

  for (let i = 0; i < csvString.length; i++) {
    const char = csvString[i]
    const nextChar = csvString[i + 1]

    if (char === '"') {
      if (insideQuote && nextChar === '"') {
        cell += '"'
        i++
      } else {
        insideQuote = !insideQuote
      }
    } else if (char === ',' && !insideQuote) {
      row.push(cell.trim())
      cell = ''
    } else if ((char === '\n' || char === '\r') && !insideQuote) {
      if (char === '\r' && nextChar === '\n') {
        i++
      }
      row.push(cell.trim())
      if (row.some(c => c !== '')) {
        lines.push(row)
      }
      row = []
      cell = ''
    } else {
      cell += char
    }
  }

  if (cell || row.length > 0) {
    row.push(cell.trim())
    if (row.some(c => c !== '')) {
      lines.push(row)
    }
  }

  if (lines.length < 2) return []

  const headers = lines[0].map(h => h.toLowerCase().replace(/[^a-z0-9_]/g, ''))
  const results = []

  for (let i = 1; i < lines.length; i++) {
    const currentLine = lines[i]
    const item = {}
    let hasData = false

    headers.forEach((header, index) => {
      const val = currentLine[index] !== undefined ? currentLine[index] : ''
      if (val) hasData = true
      
      // Standardize header mappings
      if (header.includes('name') || header.includes('store')) item.name = val
      else if (header.includes('company') || header.includes('organization')) item.company = val
      else if (header.includes('email')) item.email = val
      else if (header.includes('phone') || header.includes('mobile')) item.phone = val
      else if (header.includes('stage')) item.stage = val
      else if (header.includes('status')) item.status = val
      else if (header.includes('owner') || header.includes('assignee')) item.owner = val
      else if (header.includes('val') || header.includes('amount') || header.includes('price')) item.estimated_value = val
      else if (header.includes('source')) item.source = val
      else if (header.includes('note') || header.includes('desc')) item.notes = val
      else item[header] = val
    })

    // Fallbacks
    if (!item.name && item.company) item.name = item.company + ' Store'
    if (!item.company && item.name) item.company = item.name
    if (!item.stage) item.stage = 'New'
    if (!item.status) item.status = 'New'
    if (!item.owner) item.owner = 'Chandru'
    if (!item.source) item.source = 'CSV Import'

    if (hasData && item.name) {
      results.push(item)
    }
  }

  return results
}

/**
 * Converts array of objects into CSV string format.
 */
export function generateCSV(dataArray) {
  if (!dataArray || dataArray.length === 0) return ''

  const fields = [
    { label: 'Name', key: 'name' },
    { label: 'Company', key: 'company' },
    { label: 'Email', key: 'email' },
    { label: 'Phone', key: 'phone' },
    { label: 'Stage', key: 'stage' },
    { label: 'Status', key: 'status' },
    { label: 'Owner', key: 'owner' },
    { label: 'Estimated Value', key: 'estimated_value' },
    { label: 'Source', key: 'source' },
    { label: 'Notes', key: 'notes' },
  ]

  const headerRow = fields.map(f => `"${f.label}"`).join(',')
  const rows = dataArray.map(item => {
    return fields.map(f => {
      const val = item[f.key] ? String(item[f.key]).replace(/"/g, '""') : ''
      return `"${val}"`
    }).join(',')
  })

  return [headerRow, ...rows].join('\n')
}

/**
 * Triggers native browser download for CSV string content.
 */
export function downloadCSV(content, filename = 'store_data.csv') {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
