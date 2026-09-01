import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { processAIChat } from '../utils/crmAiEngine'
import { createLead } from '../api'

export default function AIChatBotWidget() {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [inputMsg, setInputMsg] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [speechEnabled, setSpeechEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [copyFeedback, setCopyFeedback] = useState('')
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "👋 Hi! I'm **Sky AI Copilot**. How can I assist with your CRM leads or sales pipeline today?",
      quickActions: [
        { label: '🔥 Top Deals', action: 'PROMPT_TOP_LEADS' },
        { label: '📊 Pipeline Forecast', action: 'PROMPT_PIPELINE' },
        { label: '📧 Draft Email', action: 'PROMPT_EMAIL' },
        { label: '⚡ Add Sample Lead', action: 'PROMPT_ADD_LEAD' }
      ]
    }
  ])

  const chatEndRef = useRef(null)

  // Scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isTyping, isOpen])

  // Speech Synthesis helper
  const speakText = (text) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel() // Stop any current speech
    const cleanText = text.replace(/[*_#`]/g, '').slice(0, 300) // Clean markdown tags
    const utterance = new SpeechSynthesisUtterance(cleanText)
    utterance.rate = 1.05
    utterance.pitch = 1.0
    window.speechSynthesis.speak(utterance)
  }

  // Voice Input Speech Recognition handler
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert("Voice input is not supported in your current browser. You can type your request in the chat input!")
      return
    }

    if (isListening) {
      setIsListening(false)
      return
    }

    try {
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'

      recognition.onstart = () => setIsListening(true)
      recognition.onend = () => setIsListening(false)
      recognition.onerror = (e) => {
        console.warn('Speech recognition error:', e)
        setIsListening(false)
      }
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        if (transcript) {
          setInputMsg(transcript)
          handleSend(transcript)
        }
      }
      recognition.start()
    } catch (err) {
      console.warn('Voice input error:', err)
      setIsListening(false)
    }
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
      // Process through AI Engine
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
      }, 600)

    } catch (err) {
      console.error('AI chat processing failed', err)
      setIsTyping(false)
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: "⚠️ Sorry, I encountered an issue fetching CRM context. Please try again!"
        }
      ])
    }
  }

  const handleActionClick = async (actionObj) => {
    const { action, payload } = actionObj

    if (action === 'NAVIGATE_LEADS') navigate('/leads')
    else if (action === 'NAVIGATE_PIPELINE') navigate('/pipeline')
    else if (action === 'NAVIGATE_ANALYTICS') navigate('/analytics')
    else if (action === 'NAVIGATE_EDIT') navigate(`/edit-lead/${payload}`)
    else if (action === 'PROMPT_TOP_LEADS') handleSend("Show top high value leads")
    else if (action === 'PROMPT_PIPELINE') handleSend("Show pipeline analytics & forecast")
    else if (action === 'PROMPT_EMAIL') handleSend(payload ? `Draft follow up email for ${payload}` : "Draft follow up email for top lead")
    else if (action === 'PROMPT_ADD_LEAD') handleSend("Create lead Nova Dynamics Inc email contact@novadynamics.io value $60,000")
    else if (action === 'PROMPT_BULK_EMAIL') handleSend("Draft outreach email for all new leads")
    else if (action === 'CONFIRM_CREATE_LEAD') {
      try {
        await createLead(payload)
        setMessages(prev => [...prev, {
          id: Date.now(),
          sender: 'ai',
          text: `✅ **Lead Created!** ${payload.name} (${payload.company}) was saved to your database.`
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
        setCopyFeedback('Email copied to clipboard!')
        setTimeout(() => setCopyFeedback(''), 3000)
      }
    }
  }

  // Format simple markdown string into HTML elements
  const renderFormattedText = (text) => {
    if (!text) return null
    const lines = text.split('\n')
    return lines.map((line, idx) => {
      // Bold handling
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>')
      formatted = formatted.replace(/`([^`]+)`/g, '<code class="bg-black/40 px-1 py-0.5 rounded text-secondary-fixed text-xs">$1</code>')

      if (line.startsWith('- ') || line.startsWith('• ')) {
        return (
          <div key={idx} className="flex items-start gap-2 my-1">
            <span className="text-secondary-fixed text-xs mt-1">•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^[-•]\s*/, '') }} />
          </div>
        )
      }

      return (
        <p key={idx} className={line.trim() === '' ? 'h-2' : 'my-1'} dangerouslySetInnerHTML={{ __html: formatted }} />
      )
    })
  }

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Sky AI Copilot Chat"
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 px-4 py-3 rounded-full bg-gradient-to-r from-primary-container via-purple-600 to-indigo-600 text-white font-bold shadow-[0_0_25px_rgba(157,78,221,0.5)] hover:shadow-[0_0_35px_rgba(157,78,221,0.8)] hover:scale-105 active:scale-95 transition-all duration-300 border border-white/20"
      >
        <div className="relative flex items-center justify-center w-7 h-7">
          <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">smart_toy</span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-300"></span>
          </span>
        </div>
        <span className="hidden sm:inline font-headline-md tracking-wide text-sm font-semibold">Sky AI</span>
      </button>

      {/* Floating Chat Drawer Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] max-h-[82vh] flex flex-col rounded-2xl bg-surface-container/90 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-purple-950/40 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="px-5 py-3.5 bg-gradient-to-r from-purple-900/60 via-indigo-900/60 to-surface-container border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-white shadow-md">
                <span className="material-symbols-outlined text-xl">auto_awesome</span>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-black"></span>
              </div>
              <div>
                <h3 className="font-bold text-on-surface text-base flex items-center gap-1.5">
                  Sky Copilot AI
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">v2.5</span>
                </h3>
                <p className="text-xs text-on-surface-variant/70">Context Aware CRM Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* TTS Sound Toggle */}
              <button
                onClick={() => setSpeechEnabled(!speechEnabled)}
                title={speechEnabled ? "Mute Voice Response" : "Enable Voice Response"}
                className={`p-1.5 rounded-lg transition-colors ${speechEnabled ? 'bg-cyan-500/20 text-cyan-300' : 'text-on-surface-variant/60 hover:text-on-surface hover:bg-white/5'}`}
              >
                <span className="material-symbols-outlined text-lg">{speechEnabled ? 'volume_up' : 'volume_off'}</span>
              </button>

              {/* Expand to Full Page */}
              <button
                onClick={() => { setIsOpen(false); navigate('/ai-copilot') }}
                title="Open AI Command Center Page"
                className="p-1.5 rounded-lg text-on-surface-variant/60 hover:text-on-surface hover:bg-white/5 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">open_in_full</span>
              </button>

              {/* Close Drawer */}
              <button
                onClick={() => setIsOpen(false)}
                title="Close Window"
                className="p-1.5 rounded-lg text-on-surface-variant/60 hover:text-on-surface hover:bg-white/5 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>

          {/* Quick Action Preset Chips */}
          <div className="px-4 py-2 bg-black/20 border-b border-white/5 flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleSend("Show top deals in my pipeline")}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-secondary-fixed border border-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm text-amber-400">local_fire_department</span>
              Top Deals
            </button>
            <button
              onClick={() => handleSend("Show pipeline insights and forecast")}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-secondary-fixed border border-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm text-cyan-400">analytics</span>
              Forecast
            </button>
            <button
              onClick={() => handleSend("Draft outreach email for top lead")}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-secondary-fixed border border-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm text-purple-400">mail</span>
              Draft Email
            </button>
            <button
              onClick={() => handleSend("Create lead Horizon Tech email contact@horizon.com value $40,000")}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-secondary-fixed border border-white/10 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm text-emerald-400">person_add</span>
              + Lead
            </button>
          </div>

          {/* Copy Feedback Toast */}
          {copyFeedback && (
            <div className="bg-emerald-500/20 text-emerald-300 text-xs py-1 px-4 text-center border-b border-emerald-500/30 font-medium">
              {copyFeedback}
            </div>
          )}

          {/* Chat Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-purple-600/40 border border-purple-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <span className="material-symbols-outlined text-base">smart_toy</span>
                  </div>
                )}

                <div className={`max-w-[85%] rounded-2xl p-3.5 text-sm ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none shadow-md'
                    : 'bg-white/5 border border-white/10 text-on-surface rounded-bl-none shadow-sm backdrop-blur-md'
                }`}>
                  
                  {/* Message Text */}
                  <div className="leading-relaxed">
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Embedded Rich Content Types */}

                  {/* Type 1: Lead Card */}
                  {msg.type === 'lead_card' && msg.data && (
                    <div className="mt-3 p-3 rounded-xl bg-black/30 border border-cyan-500/30 text-xs space-y-1.5">
                      <div className="flex justify-between items-center font-bold text-cyan-300">
                        <span>{msg.data.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-[10px]">{msg.data.stage || 'New'}</span>
                      </div>
                      <p className="text-on-surface-variant">{msg.data.company} • {msg.data.email}</p>
                      <div className="flex justify-between text-on-surface-variant font-mono text-[11px] pt-1">
                        <span>Est. Value: {msg.data.estimated_value || 'N/A'}</span>
                        <span className="text-emerald-400">{msg.data.status || 'Active'}</span>
                      </div>
                    </div>
                  )}

                  {/* Type 2: Multiple Lead List */}
                  {msg.type === 'lead_list' && Array.isArray(msg.data) && (
                    <div className="mt-3 space-y-2">
                      {msg.data.map((lead, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-black/30 border border-white/10 hover:border-purple-400/50 transition-colors flex items-center justify-between text-xs">
                          <div>
                            <p className="font-semibold text-on-surface">{lead.name}</p>
                            <p className="text-[11px] text-on-surface-variant/70">{lead.company}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono text-cyan-300 font-bold">{lead.estimated_value || '$0'}</p>
                            <p className="text-[10px] text-on-surface-variant/60">{lead.stage || 'New'}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Type 3: Email Template */}
                  {msg.type === 'email_template' && msg.data && (
                    <div className="mt-3 p-3 rounded-xl bg-black/40 border border-purple-500/30 text-xs font-mono text-on-surface-variant space-y-2">
                      <p className="text-purple-300 font-semibold border-b border-white/10 pb-1">To: {msg.data.to}</p>
                      <p className="text-cyan-300 font-semibold border-b border-white/10 pb-1">Subject: {msg.data.subject}</p>
                      <div className="whitespace-pre-wrap font-sans text-on-surface text-[11px] pt-1 leading-relaxed">
                        {msg.data.body}
                      </div>
                    </div>
                  )}

                  {/* Quick Action Pill Buttons embedded in response */}
                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                      {msg.quickActions.map((qa, i) => (
                        <button
                          key={i}
                          onClick={() => handleActionClick(qa)}
                          className="text-xs px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all font-medium flex items-center gap-1"
                        >
                          {qa.label}
                        </button>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}

            {/* Typing Animation Indicator */}
            {isTyping && (
              <div className="flex gap-3 items-center text-on-surface-variant/60 text-xs pl-2">
                <div className="w-7 h-7 rounded-full bg-purple-600/40 border border-purple-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                  <span className="material-symbols-outlined text-sm animate-pulse">auto_awesome</span>
                </div>
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-2 rounded-2xl">
                  <span>Sky AI is thinking</span>
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Voice Input Active Banner */}
          {isListening && (
            <div className="px-4 py-2 bg-gradient-to-r from-red-500/20 to-purple-500/20 border-t border-red-500/30 flex items-center justify-between text-xs text-red-300 animate-pulse">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">mic</span>
                Listening... Speak your request now
              </span>
              <button onClick={() => setIsListening(false)} className="underline text-white">Cancel</button>
            </div>
          )}

          {/* Chat Input Bar */}
          <div className="p-3 bg-surface border-t border-white/10 flex items-center gap-2">
            
            {/* Microphone Button */}
            <button
              onClick={toggleVoiceInput}
              title="Voice Speech Input"
              className={`p-2.5 rounded-xl border transition-all ${
                isListening
                  ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse'
                  : 'bg-white/5 border-white/10 text-on-surface-variant hover:text-cyan-300 hover:bg-white/10'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{isListening ? 'mic' : 'mic_none'}</span>
            </button>

            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Sky AI (e.g. 'Show top leads', 'Draft email')..."
              className="flex-1 bg-surface-container/30 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
            />

            <button
              onClick={() => handleSend()}
              disabled={!inputMsg.trim() || isTyping}
              className="p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold shadow-md hover:opacity-90 disabled:opacity-40 transition-all flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-xl">send</span>
            </button>
          </div>

        </div>
      )}
    </>
  )
}
