import { useEffect, useRef, useState } from 'react'
import { BRAND_INFO } from '../data/storyScenes'

const answers = [
  { topic: /visit|tour|book/i, text: 'To arrange a guided campus visit, open Contact & Campus Visits and choose your preferred date.' },
  { topic: /where|address|location|direction/i, text: 'Our campus is at ' + BRAND_INFO.address + '.' },
  { topic: /admission|grade|class|nursery/i, text: BRAND_INFO.admissionsBanner },
  { topic: /phone|call|contact|email|whatsapp/i, text: 'Contact admissions at ' + BRAND_INFO.phone + ' or ' + BRAND_INFO.email + '.' },
]
type ModelSession = { prompt: (text: string) => Promise<string>; destroy: () => void }
type BrowserModel = {
  availability: () => Promise<string>
  create: (options: { initialPrompts: { role: 'system'; content: string }[] }) => Promise<ModelSession>
}

export function HelpOptions() {
  const [chat, setChat] = useState(false)
  const phone = BRAND_INFO.phone.replace(/\D/g, '')
  return chat ? <SchoolChat onBack={() => setChat(false)} /> : (
    <div className="gb-help-options">
      <a className="gb-help-call" href={'tel:+' + phone} aria-label="Call the school">
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l1.5 5-2.7 1.8a15 15 0 0 0 6.4 6.4L16 13.5l5 1.5v4c0 1.2-.9 2-2.1 2C10.2 20.4 3.6 13.8 3 5.1 3 3.9 3.8 3 5 3Z" /></svg>
      </a>
      <a className="gb-help-whatsapp" href={'https://wa.me/' + phone} target="_blank" rel="noopener noreferrer" aria-label="Message the school on WhatsApp">
        <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.64 15.03L2 22l5.1-1.34A10 10 0 1 0 12 2Zm0 18.2a8.17 8.17 0 0 1-4.19-1.15l-.32-.19-2.84.75.76-2.77-.21-.34A8.2 8.2 0 1 1 12 20.2Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.8-.78.96-.14.16-.29.18-.54.06-.24-.13-1.04-.39-1.98-1.23-.73-.65-1.22-1.45-1.36-1.69-.14-.25-.02-.38.11-.5.11-.11.24-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.24-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7.59.25 1.05.41 1.41.52.59.19 1.12.16 1.55.1.47-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.28Z" />
            </svg>
      </a>
      <button type="button" className="gb-help-ai" onClick={() => setChat(true)}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 12a8 8 0 0 1-8 8H4l1.4-4A8 8 0 1 1 20 12Z" /><path d="M8 10h8m-8 4h5" /></svg>
        AI chat
      </button>
    </div>
  )
}

function SchoolChat({ onBack }: { onBack: () => void }) {
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<{ author: string; text: string }[]>([])
  const [busy, setBusy] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const model = useRef<ModelSession | null>(null)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      model.current?.destroy()
    }
  }, [])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, busy])

  async function send(text: string) {
    const question = text.trim()
    if (!question || busy) return
    setDraft('')
    setMessages(previous => [...previous, { author: 'You', text: question }])
    const faq = answers.find(answer => answer.topic.test(question))
    if (faq) {
      setMessages(previous => [...previous, { author: 'School FAQ', text: faq.text }])
      return
    }
    setBusy(true)
    const fallback = 'For help with that question, please use the call or WhatsApp icon under Contact options.'
    let expired = false
    const timer = window.setTimeout(() => {
      expired = true
      if (!mounted.current) return
      model.current?.destroy()
      model.current = null
      setMessages(previous => [...previous, { author: 'School FAQ', text: fallback }])
      setBusy(false)
    }, 6000)
    let reply = fallback
    let author = 'School FAQ'
    try {
      const api = (window as Window & { LanguageModel?: BrowserModel }).LanguageModel
      if (!model.current && api && await api.availability() === 'available' && mounted.current && !expired) {
        const session = await api.create({ initialPrompts: [{ role: 'system', content:
          'Answer briefly as a GenBright World School information assistant. Use only these school facts. Refer other questions to admissions. You cannot submit bookings. ' + answers.map(answer => answer.text).join(' ')
        }] })
        if (!mounted.current || expired) { session.destroy(); return }
        model.current = session
      }
      if (model.current && mounted.current && !expired) {
        const response = (await model.current.prompt(question)).trim()
        if (response) {
          reply = response
          author = 'GenBright AI'
        }
      }
    } catch {
      reply = fallback
    } finally {
      window.clearTimeout(timer)
      if (mounted.current && !expired) {
        setMessages(previous => [...previous, { author, text: reply }])
        setBusy(false)
      }
    }
  }

  return (
    <div className="gb-school-chat">
      <button type="button" className="gb-school-chat__back" onClick={onBack}>← Contact options</button>
      <div ref={log} role="log" aria-label="School chat messages" className="gb-school-chat__log">
        {messages.length === 0 && (
          <div className="gb-school-chat__welcome">
            <strong>Ask GenBright</strong>
            <p>What would you like to know about our school?</p>
            {['Which grades are open?', 'How do I book a visit?', 'Where is the campus?'].map(question =>
              <button type="button" key={question} onClick={() => void send(question)}>{question}</button>
            )}
          </div>
        )}
        {messages.map((message, index) => <p key={index} className={message.author === 'You' ? 'gb-chat-bubble gb-chat-bubble--user' : 'gb-chat-bubble'}><strong>{message.author}</strong>{message.text}</p>)}
        {busy && <p>Preparing a reply…</p>}
      </div>
      <form onSubmit={event => { event.preventDefault(); void send(draft) }}>
        <input aria-label="Your question" placeholder="Type your question…" value={draft} onChange={event => setDraft(event.target.value)} maxLength={1000} autoFocus />
        <button type="submit" disabled={busy || !draft.trim()} aria-label="Send message">↑</button>
      </form>
    </div>
  )
}
