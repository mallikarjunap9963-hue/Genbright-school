import { useEffect, useRef, useState } from 'react'
import { BRAND_INFO } from '../data/storyScenes'
import { SCHOOL_FAQS } from '../data/schoolFaqs'

const STARTER_QUESTIONS = [
  'Which grades are open?',
  'How do I book a visit?',
  'Where is the campus?',
  'What are the school hours?',
  'Which curriculum does GenBright follow?',
  'Is school transport available?',
]

const FAQ_CONTEXT = SCHOOL_FAQS.map(({ question, answer }) => `Q: ${question}\nA: ${answer}`).join('\n\n')

function findFaqAnswer(question: string) {
  const normalizedQuestion = question.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
  const matches = SCHOOL_FAQS.map(faq => {
    const matchedKeywords = faq.keywords
      .map(keyword => keyword.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim())
      .filter(keyword => normalizedQuestion.includes(keyword))
    return {
      faq,
      score: Math.max(0, ...matchedKeywords.map(keyword => keyword.split(' ').length)),
    }
  }).filter(match => match.score > 0).sort((a, b) => b.score - a.score)

  if (!matches.length || (matches[1] && matches[0].score === matches[1].score)) return undefined
  return matches[0].faq.answer
}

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
  const [showFollowUp, setShowFollowUp] = useState(false)
  const [ended, setEnded] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const model = useRef<ModelSession | null>(null)
  const followUpTimer = useRef<number | null>(null)
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (followUpTimer.current !== null) window.clearTimeout(followUpTimer.current)
      model.current?.destroy()
    }
  }, [])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, busy])

  function addReply(author: string, text: string) {
    setMessages(previous => [...previous, { author, text }])
    setBusy(false)
    if (followUpTimer.current !== null) window.clearTimeout(followUpTimer.current)
    followUpTimer.current = window.setTimeout(() => {
      if (mounted.current) setShowFollowUp(true)
    }, 1400)
  }

  async function send(text: string) {
    const question = text.trim()
    if (!question || busy || ended) return
    if (followUpTimer.current !== null) window.clearTimeout(followUpTimer.current)
    setShowFollowUp(false)
    setDraft('')
    setMessages(previous => [...previous, { author: 'You', text: question }])
    const faqAnswer = findFaqAnswer(question)
    if (faqAnswer) {
      addReply('GenBright', faqAnswer)
      return
    }
    setBusy(true)
    const fallback = `I’m sorry, I don’t have a reliable answer for that yet. Please contact admissions at ${BRAND_INFO.phone} or ${BRAND_INFO.email}, and the team will be happy to help.`
    let expired = false
    const timer = window.setTimeout(() => {
      expired = true
      if (!mounted.current) return
      model.current?.destroy()
      model.current = null
      addReply('GenBright', fallback)
    }, 6000)
    let reply = fallback
    let author = 'GenBright'
    try {
      const api = (window as Window & { LanguageModel?: BrowserModel }).LanguageModel
      if (!model.current && api && await api.availability() === 'available' && mounted.current && !expired) {
        const session = await api.create({ initialPrompts: [{ role: 'system', content:
          'Answer briefly as a GenBright World School information assistant using only the FAQ facts below. Do not invent details or infer facts that are not stated. If the FAQ does not answer the question, direct the family to admissions. You cannot submit bookings. FAQ:\n\n' + FAQ_CONTEXT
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
        addReply(author, reply)
      }
    }
  }

  function endChat() {
    if (followUpTimer.current !== null) window.clearTimeout(followUpTimer.current)
    setShowFollowUp(false)
    setEnded(true)
    setMessages(previous => [...previous, {
      author: 'GenBright',
      text: 'Thank you for chatting with GenBright. We hope we could help you and your family.',
    }])
  }

  function askAnotherQuestion() {
    if (followUpTimer.current !== null) window.clearTimeout(followUpTimer.current)
    followUpTimer.current = null
    model.current?.destroy()
    model.current = null
    setDraft('')
    setMessages([])
    setShowFollowUp(false)
    input.current?.focus()
  }

  return (
    <div className="gb-school-chat">
      {!ended && <button type="button" className="gb-school-chat__back" onClick={onBack}>← Contact options</button>}
      <div ref={log} role="log" aria-label="School chat messages" className="gb-school-chat__log">
        {messages.length === 0 && (
          <div className="gb-school-chat__welcome">
            <strong>Ask GenBright</strong>
            <p>What would you like to know about our school?</p>
            {STARTER_QUESTIONS.map(question =>
              <button type="button" key={question} onClick={() => void send(question)}>{question}</button>
            )}
          </div>
        )}
        {messages.map((message, index) => <p key={index} className={message.author === 'You' ? 'gb-chat-bubble gb-chat-bubble--user' : 'gb-chat-bubble'}><strong>{message.author}</strong>{message.text}</p>)}
        {busy && <p>Preparing a reply…</p>}
      </div>
      {showFollowUp && !ended && (
        <div className="gb-school-chat__follow-up">
          <p>Would you like help with anything else?</p>
          <button type="button" onClick={askAnotherQuestion}>Ask another question</button>
          <button type="button" onClick={onBack}>Contact admissions</button>
          <button type="button" onClick={endChat}>End chat</button>
        </div>
      )}
      {ended ? (
        <button type="button" className="gb-school-chat__contact-options" onClick={onBack}>Back to contact options</button>
      ) : (
        <form onSubmit={event => { event.preventDefault(); void send(draft) }}>
          <input ref={input} aria-label="Your question" placeholder="Type your question…" value={draft} onChange={event => setDraft(event.target.value)} maxLength={1000} autoFocus />
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Send message">↑</button>
        </form>
      )}
    </div>
  )
}
