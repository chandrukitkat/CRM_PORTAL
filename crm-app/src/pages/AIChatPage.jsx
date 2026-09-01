import { useState, useEffect, useRef } from 'react'
import { processAIChat } from '../utils/crmAiEngine'
import { getLeads, createLead } from '../api'

export default function AIChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "✨ Welcome to **Sky AI Command Center**!\n\nI am connected directly to your CRM database. Ask me to analyze leads, forecast deal pipelines, generate email drafts, or create new leads via voice or text.",
      quickActions: [
        { label: '🔥 Top Value Leads', action: 'PROMPT_TOP_LEADS' },
        { label: '📊 Pipeline Forecast', action: 'PROMPT_PIPELINE' },
        { label: '📧 Draft Outreach Email', action: 'PROMPT_EMAIL' },
        { label: '⚡ Add Prospect Lead', action: 'PROMPT_ADD_LEAD' }
      ]
    }
  ])

  const [inputMsg, setInputMsg] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [speechEnabled, setSpeechEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [leadsCount, setLeadsCount] = useState(0)
  const [pipelineVal, setPipelineVal] = useState('$0')

  const chatEndRef = useRef(null)

  // Fetch initial CRM summary stats for header
  useEffect(() => {
    getLeads().then(data => {
      if (Array.isArray(data)) {
        setLeadsCount(data.length)
        const total = data.reduce((sum, l) => {
          const val = parseFloat(String(l.estimated_value || '0').replace(/[^0-9.-]+/g, ''))
          return sum + (isNaN(val) ? 0 : val)
        }, 0)
        setPipelineVal(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(total))
      }
    }).catch(err => console.warn('Failed to load lead stats', err))
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const speakText = (text) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const cleanText = text.replace(/[*_#`]/g, '').slice(0, 300)
    const utterance = new SpeechSynthesisUtterance(cleanText)
    window.speechSynthesis.speak(utterance)
  }

  const handleSend = async (customPrompt) => {
    const textToSend = customPrompt || inputMsg
    if (!textToSend.trim()) return

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: textToSend
    }

    setMessages(prev => [...prev, userMessage])
    if (!customPrompt) setInputMsg('')
    setIsTyping(true)

    try {
      const response = await processAIChat({ message: textToSend, history: messages })
      
      setTimeout(() => {
        const aiMessage = {
          id: Date.now() + 1,
          sender: 'ai',
          text: response.text,
          type: response.type,
          data: response.data,
          quickActions: response.quickActions
        }
        setMessages(prev => [...prev, aiMessage])
        setIsTyping(false)
        speakText(response.text)
      }, 500)

    } catch (err) {
      setIsTyping(false)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: "⚠️ System error processing request. Please try again."
      }])
    }
  }

  const handleActionClick = async (actionObj) => {
    const { action, payload } = actionObj
    if (action === 'PROMPT_TOP_LEADS') handleSend("Show top high value leads")
    else if (action === 'PROMPT_PIPELINE') handleSend("Show pipeline analytics & forecast")
    else if (action === 'PROMPT_EMAIL') handleSend(payload ? `Draft follow up email for ${payload}` : "Draft follow up email for top lead")
    else if (action === 'PROMPT_ADD_LEAD') handleSend("Create lead Nexa Corp email contact@nexa.io value $75,000")
    else if (action === 'CONFIRM_CREATE_LEAD') {
      try {
        await createLead(payload)
        setMessages(prev => [...prev, {
          id: Date.now(),
          sender: 'ai',
          text: `✅ **Lead Successfully Created!** ${payload.name} (${payload.company}) saved to CRM.`
        }])
      } catch (e) {
        setMessages(prev => [...prev, {
          id: Date.now(),
          sender: 'ai',
          text: `⚠️ **Failed to save lead in database.** ${e?.message || 'Please check backend connection.'}`
        }])
      }
    }
    else if (action === 'COPY_EMAIL') {
      const lastEmail = [...messages].reverse().find(m => m.type === 'email_template')
      if (lastEmail?.data) {
        const textToCopy = `Subject: ${lastEmail.data.subject}\n\n${lastEmail.data.body}`
        navigator.clipboard.writeText(textToCopy)
        alert('Email copied to clipboard!')
      }
    }
  }

  const exportChatLog = () => {
    const textLog = messages.map(m => `[${m.sender.toUpperCase()}]: ${m.text}`).join('\n\n')
    const blob = new Blob([textLog], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Sky_AI_Copilot_Transcript_${new Date().toISOString().slice(0, 10)}.md`
    a.click()
  }

  const renderFormattedText = (text) => {
    if (!text) return null
    return text.split('\n').map((line, idx) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      formatted = formatted.replace(/`([^`]+)`/g, '<code class="bg-black/40 px-1.5 py-0.5 rounded text-secondary-fixed text-xs">$1</code>')
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1">
            <span className="text-cyan-400 text-xs mt-1">•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^[-•]\s*/, '') }} />
          </div>
        )
      }
      return <p key={idx} className={line.trim() === '' ? 'h-2' : 'my-1'} dangerouslySetInnerHTML={{ __html: formatted }} />
    })
  }

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-surface-container/60 border border-white/10 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
            <span className="material-symbols-outlined text-3xl">auto_awesome</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-on-surface flex items-center gap-3">
              Sky AI Command Center
              <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                Live CRM Synced
              </span>
            </h1>
            <p className="text-sm text-on-surface-variant/80 mt-1">
              Autonomous sales copilot & intelligence query engine
            </p>
          </div>
        </div>

        {/* Stats Badges */}
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-xl bg-black/30 border border-white/10 text-center">
            <p className="text-xs text-on-surface-variant">Active Leads</p>
            <p className="text-lg font-bold font-mono text-cyan-300">{leadsCount}</p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-black/30 border border-white/10 text-center">
            <p className="text-xs text-on-surface-variant">Gross Pipeline</p>
            <p className="text-lg font-bold font-mono text-emerald-400">{pipelineVal}</p>
          </div>
          <button
            onClick={exportChatLog}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-on-surface text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            Export Chat
          </button>
        </div>
      </div>

      {/* Grid Layout: Left Prompt Library + Right Chat Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Sidebar: Prompt Library */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-4 rounded-2xl bg-surface-container/20 border border-white/10 backdrop-blur-xl">
            <h3 className="text-sm font-bold text-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-cyan-400 text-base">auto_stories</span>
              Prompt Library
            </h3>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-purple-300 mb-1.5 uppercase tracking-wider">🚀 Sales & Outreach</p>
                <div className="space-y-1.5">
                  <button
                    onClick={() => handleSend("Draft outreach email for top lead")}
                    className="w-full text-left text-xs p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-on-surface-variant hover:text-cyan-300 transition-colors"
                  >
                    📧 Draft Cold Email Pitch
                  </button>
                  <button
                    onClick={() => handleSend("How to handle pricing objection?")}
                    className="w-full text-left text-xs p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-on-surface-variant hover:text-cyan-300 transition-colors"
                  >
                    💡 Price Objection Strategy
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-cyan-300 mb-1.5 uppercase tracking-wider">📊 Analytics & Forecast</p>
                <div className="space-y-1.5">
                  <button
                    onClick={() => handleSend("Show pipeline analytics & forecast")}
                    className="w-full text-left text-xs p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-on-surface-variant hover:text-cyan-300 transition-colors"
                  >
                    📈 30-Day Revenue Forecast
                  </button>
                  <button
                    onClick={() => handleSend("Show top high value leads")}
                    className="w-full text-left text-xs p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-on-surface-variant hover:text-cyan-300 transition-colors"
                  >
                    🔥 High Probability Deals
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-emerald-300 mb-1.5 uppercase tracking-wider">⚡ Instant Operations</p>
                <div className="space-y-1.5">
                  <button
                    onClick={() => handleSend("Create lead Enterprise Corp email sales@enterprise.com value $120,000")}
                    className="w-full text-left text-xs p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-on-surface-variant hover:text-cyan-300 transition-colors"
                  >
                    ➕ Create Enterprise Lead
                  </button>
                </div>
              </div>
            </div>

            {/* Audio Toggle */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-on-surface-variant">Voice Response (TTS)</span>
              <button
                onClick={() => setSpeechEnabled(!speechEnabled)}
                className={`px-3 py-1 rounded-full border transition-all ${speechEnabled ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' : 'bg-white/5 text-on-surface-variant border-white/10'}`}
              >
                {speechEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

          </div>
        </div>

        {/* Right Main Chat Window */}
        <div className="lg:col-span-3 flex flex-col h-[650px] rounded-2xl bg-surface-container/20 border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
          
          {/* Messages Feed */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <span className="material-symbols-outlined text-lg">smart_toy</span>
                  </div>
                )}

                <div className={`max-w-[80%] rounded-2xl p-4 text-sm ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none shadow-lg'
                    : 'bg-white/5 border border-white/10 text-on-surface rounded-bl-none shadow-md backdrop-blur-md'
                }`}>
                  <div className="leading-relaxed">
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Render Embedded Rich UI Components */}
                  {msg.type === 'lead_card' && msg.data && (
                    <div className="mt-3 p-4 rounded-xl bg-black/40 border border-cyan-500/30 text-xs space-y-2">
                      <div className="flex justify-between items-center font-bold text-cyan-300 text-sm">
                        <span>{msg.data.name}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-xs">{msg.data.stage || 'New'}</span>
                      </div>
                      <p className="text-on-surface-variant/80">{msg.data.company} • {msg.data.email}</p>
                      <div className="flex justify-between text-on-surface-variant font-mono text-xs pt-1 border-t border-white/10">
                        <span>Estimated Value: <strong className="text-white">{msg.data.estimated_value || 'N/A'}</strong></span>
                        <span className="text-emerald-400 font-semibold">{msg.data.status || 'Active'}</span>
                      </div>
                    </div>
                  )}

                  {msg.type === 'lead_list' && Array.isArray(msg.data) && (
                    <div className="mt-3 space-y-2">
                      {msg.data.map((lead, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-semibold text-on-surface text-sm">{lead.name}</p>
                            <p className="text-on-surface-variant/70">{lead.company} • {lead.email}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono text-cyan-300 font-bold text-sm">{lead.estimated_value || '$0'}</p>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-on-surface-variant">{lead.stage || 'New'}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.type === 'email_template' && msg.data && (
                    <div className="mt-3 p-4 rounded-xl bg-black/50 border border-purple-500/30 text-xs font-mono text-on-surface-variant space-y-2">
                      <p className="text-purple-300 font-semibold border-b border-white/10 pb-1">To: {msg.data.to}</p>
                      <p className="text-cyan-300 font-semibold border-b border-white/10 pb-1">Subject: {msg.data.subject}</p>
                      <div className="whitespace-pre-wrap font-sans text-on-surface text-xs pt-1 leading-relaxed">
                        {msg.data.body}
                      </div>
                    </div>
                  )}

                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-2">
                      {msg.quickActions.map((qa, i) => (
                        <button
                          key={i}
                          onClick={() => handleActionClick(qa)}
                          className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all font-medium"
                        >
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 items-center text-on-surface-variant/60 text-xs pl-2">
                <div className="w-8 h-8 rounded-full bg-purple-600/40 border border-purple-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                  <span className="material-symbols-outlined text-base animate-pulse">auto_awesome</span>
                </div>
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-4 py-2.5 rounded-2xl">
                  <span>Sky AI is analyzing CRM data</span>
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Bottom Prompt Input */}
          <div className="p-4 bg-surface border-t border-white/10 flex items-center gap-3">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Sky AI Copilot anything about your CRM, leads, or pipeline..."
              className="flex-1 bg-surface-container/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputMsg.trim() || isTyping}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-bold shadow-lg hover:opacity-90 disabled:opacity-40 transition-all flex items-center gap-2 shrink-0"
            >
              <span>Send</span>
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}
