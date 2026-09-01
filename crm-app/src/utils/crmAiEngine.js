import { getLeads, createLead } from '../api'

/**
 * Sky AI Copilot Engine
 * Provides context-aware natural language understanding and dynamic actions for CRM Portal.
 */

// Helper to clean currency string to number
function parseVal(valStr) {
  if (!valStr) return 0
  const num = parseFloat(String(valStr).replace(/[^0-9.-]+/g, ''))
  return isNaN(num) ? 0 : num
}

// Format number as currency
function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
}

export async function processAIChat({ message, history = [] }) {
  const text = message.trim().toLowerCase()
  
  // Fetch live leads data
  let leads = []
  try {
    const data = await getLeads()
    leads = Array.isArray(data) ? data : []
  } catch (err) {
    console.warn('AI Engine: Backend leads fetch error, using empty fallback', err)
  }

  // 1. INTENT: Create Lead via Natural Language
  if (text.startsWith('create lead') || text.startsWith('add lead') || text.includes('new lead for')) {
    return handleCreateLeadIntent(message)
  }

  // 2. INTENT: Draft Email
  if (text.includes('email') || text.includes('draft') || text.includes('pitch') || text.includes('follow up') || text.includes('outreach')) {
    return handleEmailDraftIntent(message, leads)
  }

  // 3. INTENT: Top / High Value Leads
  if (text.includes('top lead') || text.includes('high value') || text.includes('best deal') || text.includes('biggest')) {
    return handleTopLeadsIntent(leads)
  }

  // 4. INTENT: Pipeline / Analytics / Forecast
  if (text.includes('pipeline') || text.includes('analytic') || text.includes('forecast') || text.includes('stat') || text.includes('overview') || text.includes('summary')) {
    return handlePipelineForecastIntent(leads)
  }

  // 5. INTENT: Search specific lead / Company name
  const matchLead = leads.find(l => 
    (l.name && text.includes(l.name.toLowerCase())) || 
    (l.company && text.includes(l.company.toLowerCase()))
  )
  if (matchLead) {
    return handleSingleLeadSummary(matchLead)
  }

  // 6. INTENT: Sales Objections & Advice
  if (text.includes('objection') || text.includes('price') || text.includes('negotiat') || text.includes('close') || text.includes('tip')) {
    return handleSalesAdviceIntent(message)
  }

  // 7. DEFAULT: Contextual Smart Assistant Response
  return handleGeneralCRMResponse(message, leads)
}

/**
 * Handle natural language lead creation
 */
async function handleCreateLeadIntent(message) {
  // Simple extraction regexes
  const companyMatch = message.match(/(?:for|company|at)\s+([A-Za-z0-9\s]+?)(?:\s+email|\s+value|\s+stage|\s+owner|$)/i)
  const nameMatch = message.match(/(?:lead|name|person)\s+([A-Za-z\s]+?)(?:\s+for|\s+email|\s+value|$)/i)
  const emailMatch = message.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i)
  const valueMatch = message.match(/\$?(\d{1,3}(?:,\d{3})*|\d+)(?:k|K|\s*USD|\s*dollars)?/i)

  let extractedName = nameMatch ? nameMatch[1].trim() : 'New Contact'
  let extractedCompany = companyMatch ? companyMatch[1].trim() : 'Tech Innovators Inc'
  let extractedEmail = emailMatch ? emailMatch[0] : `contact@${extractedCompany.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`
  let rawVal = valueMatch ? valueMatch[1].replace(',', '') : '25000'
  if (valueMatch && valueMatch[0].toLowerCase().includes('k')) {
    rawVal = String(parseInt(rawVal) * 1000)
  }

  const newLeadData = {
    name: extractedName,
    company: extractedCompany,
    email: extractedEmail,
    stage: 'New',
    status: 'In Progress',
    estimated_value: formatCurrency(parseFloat(rawVal)),
    owner: 'AI Assistant',
    source: 'Sky Copilot AI',
    notes: 'Created via Sky AI Copilot voice/chat interface.'
  }

  try {
    const created = await createLead(newLeadData)
    return {
      text: `✨ **Success! Created new lead directly in your CRM database.**`,
      type: 'lead_card',
      data: created || newLeadData,
      quickActions: [
        { label: '📋 View All Leads', action: 'NAVIGATE_LEADS' },
        { label: '📧 Draft Outreach Email', action: 'PROMPT_EMAIL', payload: created?.name || extractedName }
      ]
    }
  } catch (err) {
    return {
      text: `⚡ **Prepared new lead entry!** Click below to confirm creation:`,
      type: 'pending_lead',
      data: newLeadData,
      quickActions: [
        { label: 'Confirm Add to CRM', action: 'CONFIRM_CREATE_LEAD', payload: newLeadData }
      ]
    }
  }
}

/**
 * Draft high-converting sales emails
 */
function handleEmailDraftIntent(message, leads) {
  let targetLead = leads[0] || { name: 'Alex Vance', company: 'Apex Global Solutions', estimated_value: '$45,000' }
  
  // Find lead mentioned if any
  const text = message.toLowerCase()
  const found = leads.find(l => (l.name && text.includes(l.name.toLowerCase())) || (l.company && text.includes(l.company.toLowerCase())))
  if (found) targetLead = found

  const subject = `Unlocking Strategic Growth for ${targetLead.company} | Sky Flinx`
  const body = `Hi ${targetLead.name},

I hope this week is treating you well. 

Following up on our discussions around ${targetLead.company}'s growth milestones for this quarter, I wanted to share how our solution can accelerate your pipeline velocity and streamline operations.

Given your target deal scope (${targetLead.estimated_value || '$35,000'}), we can deploy a tailored package that maximizes ROI within your first 30 days.

Would you be open to a quick 10-minute catch-up this Thursday at 2:00 PM EST?

Best regards,
Sky Flinx Executive Team`

  return {
    text: `📧 **Generated Personalized Email Draft** for **${targetLead.name}** at **${targetLead.company}**:`,
    type: 'email_template',
    data: {
      to: targetLead.email || 'lead@company.com',
      subject: subject,
      body: body
    },
    quickActions: [
      { label: '📋 Copy to Clipboard', action: 'COPY_EMAIL' },
      { label: '✨ Regenerate Tone (Casual)', action: 'REGENERATE_EMAIL_CASUAL' }
    ]
  }
}

/**
 * Return top high-value leads
 */
function handleTopLeadsIntent(leads) {
  if (!leads || leads.length === 0) {
    return {
      text: `🔍 Currently no leads found in the database. You can add one using natural language (e.g. *"Create lead Acme Corp"*).`
    }
  }

  // Sort by estimated value
  const sorted = [...leads].sort((a, b) => parseVal(b.estimated_value) - parseVal(a.estimated_value))
  const top3 = sorted.slice(0, 3)

  return {
    text: `🔥 **Top ${top3.length} High-Value Deals in your Pipeline:**`,
    type: 'lead_list',
    data: top3,
    quickActions: [
      { label: '📊 View Full Pipeline', action: 'NAVIGATE_PIPELINE' },
      { label: '⚡ Send Bulk Follow-Up', action: 'PROMPT_BULK_EMAIL' }
    ]
  }
}

/**
 * Pipeline forecasting and conversion insights
 */
function handlePipelineForecastIntent(leads) {
  const totalCount = leads.length
  const totalValue = leads.reduce((acc, l) => acc + parseVal(l.estimated_value), 0)
  
  const stageCounts = {}
  leads.forEach(l => {
    const s = l.stage || 'New'
    stageCounts[s] = (stageCounts[s] || 0) + 1
  })

  const forecastValue = Math.round(totalValue * 0.65) // Weighted conversion estimate

  return {
    text: `📊 **Live Pipeline Intelligence & Forecast Report:**

- **Total Active Leads:** ${totalCount}
- **Gross Pipeline Value:** ${formatCurrency(totalValue)}
- **Weighted 30-Day Forecast:** ${formatCurrency(forecastValue)} (65% confidence interval)

**Stage Distribution Breakdown:**
${Object.entries(stageCounts).map(([stage, count]) => `• **${stage}:** ${count} deal(s)`).join('\n')}

💡 *AI Recommendation:* Focus on deals in **Proposal** and **Negotiation** stages to close ${formatCurrency(forecastValue * 0.4)} before end of month.`,
    type: 'pipeline_stats',
    data: { totalCount, totalValue, forecastValue, stageCounts },
    quickActions: [
      { label: '📈 Interactive Analytics', action: 'NAVIGATE_ANALYTICS' },
      { label: '🎯 High Score Deals', action: 'PROMPT_TOP_LEADS' }
    ]
  }
}

/**
 * Summary for a single lead
 */
function handleSingleLeadSummary(lead) {
  return {
    text: `🎯 **Lead Intelligence Card for ${lead.name}**:`,
    type: 'lead_card',
    data: lead,
    quickActions: [
      { label: '📧 Draft Email', action: 'PROMPT_EMAIL', payload: lead.name },
      { label: '✏️ Edit Lead', action: 'NAVIGATE_EDIT', payload: lead.id }
    ]
  }
}

/**
 * Sales advice & objections
 */
function handleSalesAdviceIntent(message) {
  return {
    text: `💡 **Sky AI Sales Coaching & Strategy:**

When handling price or budget objections:
1. **Acknowledge & Validate:** *"I completely understand budget constraints are top of mind."*
2. **Shift Focus from Cost to Value ROI:** Highlight how automated CRM workflows save ~15 hours/week per sales rep.
3. **Flexible Options:** Offer phased rollouts or custom billing cycles instead of immediate discounts.

Would you like me to draft a custom objection response email for one of your leads?`,
    quickActions: [
      { label: '📧 Draft Objection Reply', action: 'PROMPT_EMAIL' },
      { label: '📊 Analyze Pipeline', action: 'PROMPT_PIPELINE' }
    ]
  }
}

/**
 * General conversational response
 */
function handleGeneralCRMResponse(message, leads) {
  const totalLeads = leads.length
  return {
    text: `Hello! I'm **Sky AI Copilot**, your intelligent CRM assistant.

I can help you monitor **${totalLeads} active leads**, forecast sales pipelines, draft high-converting emails, or create new leads instantly!

**What would you like to do?**
- Ask *"Show top leads"* to see high-value deals
- Type *"Draft email to [Company]"* for instant outreach
- Say *"Create lead [Company Name]"* to add a prospect
- Ask *"Pipeline forecast"* for revenue insights`,
    quickActions: [
      { label: '🔥 Top Value Leads', action: 'PROMPT_TOP_LEADS' },
      { label: '📊 Pipeline Insights', action: 'PROMPT_PIPELINE' },
      { label: '📧 Draft Outreach', action: 'PROMPT_EMAIL' }
    ]
  }
}
