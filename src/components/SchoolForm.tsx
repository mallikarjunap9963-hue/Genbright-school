import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import type { SchoolFormRoute } from '../data/schoolForms'

type FieldType = 'text' | 'email' | 'tel' | 'date' | 'textarea'

function Field({ name, label, type = 'text', required = false, fullWidth = false, placeholder, autoComplete }: {
  name: string
  label: string
  type?: FieldType
  required?: boolean
  fullWidth?: boolean
  placeholder?: string
  autoComplete?: string
}) {
  return (
    <label className={fullWidth ? 'gb-school-form__field--wide' : undefined}>
      <span>{label}{required && <span className="gb-required-mark" aria-hidden="true"> *</span>}</span>
      {type === 'textarea'
        ? <textarea name={name} required={required} rows={fullWidth ? 2 : 3} maxLength={3000} placeholder={placeholder} autoComplete={autoComplete} />
        : <input name={name} type={type} required={required} maxLength={200} />}
    </label>
  )
}

function Choice({ name, label, options, initial = '', required = true }: {
  name: string
  label: string
  options: string[]
  initial?: string
  required?: boolean
}) {
  return (
    <label>
      <span>{label}{required && <span className="gb-required-mark" aria-hidden="true"> *</span>}</span>
      <select name={name} defaultValue={initial} required={required}>
        <option value="" disabled={required}>Select an option</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

const stages = ['Application and student', 'Family and emergency contacts', 'Schooling, care and services', 'Documents and declaration']
const MAX_PHOTO_BYTES = 200 * 1024
const MAX_DOC_BYTES = 5 * 1024 * 1024

interface UploadCardProps {
  name: string
  label: string
  hint: string
  accept: string
  maxBytes: number
  maxLabel: string
  imageOnly?: boolean
}

function UploadCard({ name, label, hint, accept, maxBytes, maxLabel, imageOnly = false }: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fileMeta, setFileMeta] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) {
      setFileMeta(null)
      setError(null)
      return
    }
    if (imageOnly && !file.type.startsWith('image/')) {
      input.value = ''
      setFileMeta(null)
      setError('Please select a valid image file (JPG, PNG or WebP).')
      return
    }
    if (file.size > maxBytes) {
      input.value = ''
      setFileMeta(null)
      setError(`File must be ${maxLabel} or smaller.`)
      return
    }
    setError(null)
    const sizeLabel =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`
    setFileMeta(`${file.name} (${sizeLabel})`)
  }

  function handleClear() {
    if (inputRef.current) inputRef.current.value = ''
    setFileMeta(null)
    setError(null)
  }

  return (
    <div className={`gb-upload-card${fileMeta ? ' is-selected' : ''}${error ? ' has-error' : ''}`}>
      <div className="gb-upload-card__top">
        <div className="gb-upload-card__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <div className="gb-upload-card__info">
          <span className="gb-upload-card__title">{label}</span>
          <span className="gb-upload-card__hint">{hint}</span>
        </div>
      </div>

      <div className="gb-upload-card__controls">
        <label className="gb-upload-card__trigger">
          <input
            ref={inputRef}
            name={name}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="gb-upload-card__input"
          />
          <span>{fileMeta ? 'Change file' : 'Choose file'}</span>
        </label>
        {fileMeta && (
          <button
            type="button"
            className="gb-upload-card__clear"
            onClick={handleClear}
            aria-label={`Remove ${label}`}
          >
            Remove
          </button>
        )}
      </div>

      {fileMeta && <p className="gb-upload-card__meta">{fileMeta}</p>}
      {error && <p className="gb-upload-card__error" role="alert">{error}</p>}
    </div>
  )
}

export function SchoolForm({ route, showHeading = true }: { route: SchoolFormRoute; showHeading?: boolean }) {
  const { kind, role, interest, subject } = route
  const isApplication = kind === 'student-application'
  const isVisit = kind === 'campus-visit'
  const title = subject ?? (isApplication ? 'Student Admission Application' : isVisit ? 'Campus Visit & Admission Enquiry' : 'Community Connection Enquiry')
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'unavailable' | 'failed'>('idle')
  const sending = useRef(false)
  const stepHeading = useRef<HTMLHeadingElement>(null)
  const endpoint = import.meta.env.VITE_SCHOOL_FORMS_ENDPOINT?.trim()
  const privacyUrl = import.meta.env.VITE_SCHOOL_PRIVACY_NOTICE_URL?.trim()
  const canSubmit = Boolean(endpoint && privacyUrl)
  const isLastStep = step === stages.length - 1

  function goToStep(next: number) {
    setStep(next)
    window.requestAnimationFrame(() => stepHeading.current?.focus())
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current || (isApplication && !isLastStep)) return
    if (!endpoint || !privacyUrl) {
      setStatus('unavailable')
      return
    }

    const data = new FormData(event.currentTarget)
    if (data.get('website')) return
    data.set('formType', kind)
    if (subject) data.set('subject', subject)
    sending.current = true
    setStatus('sending')
    try {
      const url = new URL(endpoint, window.location.origin)
      if (url.protocol !== 'https:' && url.origin !== window.location.origin) throw new Error('Invalid endpoint')
      const response = await fetch(url, { method: 'POST', body: new URLSearchParams([...data].map(([key, value]) => [key, value instanceof File ? value.name : String(value)])) })
      if (!response.ok || !(response.headers.get('content-type') ?? '').includes('application/json')) throw new Error('Submission failed')
      const result: unknown = await response.json()
      if (typeof result !== 'object' || result === null || !('accepted' in result) || result.accepted !== true) throw new Error('Submission was not accepted')
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      sending.current = false
    }
  }

  if (status === 'sent') {
    return (
      <div className="gb-modal-confirmation" role="status">
        <h3>{isApplication ? 'Application received' : 'Enquiry received'}</h3>
        <p>The school team will review your details. Any campus visit or admission will be confirmed separately.</p>
      </div>
    )
  }

  return (
    <form className="gb-modal-form gb-school-form" onSubmit={submit} noValidate={isApplication && !isLastStep}>
      <header className="gb-school-form__header">
        {showHeading && <h3>{title}</h3>}
        <p>{isApplication ? 'Admissions 2027–28 · Nursery to Grade 8. Required fields are marked with an asterisk.' : 'Fields marked with an asterisk are required.'}</p>
      </header>
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {isApplication ? (
        <>
          <div className="gb-school-form__progress">
            <div className="gb-school-form__progress-label">
              <h4 ref={stepHeading} tabIndex={-1}>{stages[step]}</h4>
              <span>Step {step + 1} of {stages.length}</span>
            </div>
            <progress aria-label="Application progress" value={step + 1} max={stages.length} />
          </div>
          <fieldset hidden={step !== 0} data-application-step>
            <div className="gb-form-grid">
              <Choice name="grade" label="Grade applying for" required={false} options={['Nursery', 'LKG', 'UKG', ...Array.from({ length: 8 }, (_, i) => `Grade ${i + 1}`)]} />
              <Field name="applicationDate" label="Application date" type="date" required />
              <Field name="studentName" label="Student full name" />
              <Field name="dateOfBirth" label="Date of birth" type="date" />
              <Field name="preferredName" label="Preferred name" />
              <Field name="homeLanguage" label="Home language" />
              <Field
                name="homeAddress"
                label="Home address"
                type="textarea"
                required
                fullWidth
                autoComplete="street-address"
                placeholder="House or flat number, street, area, city and PIN code"
              />
            </div>
          </fieldset>
          <fieldset hidden={step !== 1} data-application-step>
            <div className="gb-form-grid">
              <Field name="guardian1Name" label="Parent or guardian 1 name" required />
              <Choice name="guardian1Relationship" label="Relationship to student" options={['Mother', 'Father', 'Others']} />
              <Field name="guardian1Phone" label="Parent or guardian 1 phone" type="tel" required />
              <Field name="guardian1Email" label="Parent or guardian 1 email" type="email" required />
              <Field name="guardian2Name" label="Parent or guardian 2 name" />
              <Field name="guardian2Relationship" label="Parent or guardian 2 relationship" />
              <Field name="guardian2Phone" label="Parent or guardian 2 phone" type="tel" />
              <Field name="guardian2Email" label="Parent or guardian 2 email" type="email" />
              <Field name="emergencyName" label="Emergency contact name" required />
              <Choice name="emergencyRelationship" label="Emergency contact relationship" options={['Mother', 'Father', 'Others']} />
              <Field name="emergencyPhone" label="Emergency contact phone" type="tel" required />
            </div>
          </fieldset>
          <fieldset hidden={step !== 2} data-application-step>
            <div className="gb-form-grid">
              <Field name="previousSchool" label="Previous school, if applicable" />
              <Field name="previousGrade" label="Previous grade" />
              <Field name="interests" label="Your child’s interests and strengths" type="textarea" />
              <Field name="learningSupport" label="Learning or transition support" type="textarea" />
              {canSubmit && <Field name="careNeeds" label="Confidential health, care or dietary needs needed for school participation" type="textarea" />}
              <Choice name="transport" label="School transport" options={['Required', 'Not required', 'Discuss route options']} />
              <Choice name="foodService" label="Optional food service" options={['Requested', 'Not requested', 'Discuss dietary options']} />
            </div>
            <label className="gb-checkbox"><input type="checkbox" name="admissionsUpdates" value="yes" /> Send me admissions updates.</label>
            <p>The school handles photo, media, field-trip and activity permissions separately.</p>
          </fieldset>
          <fieldset hidden={step !== 3} data-application-step>
            <div className="gb-school-form__uploads-section">
              <p className="gb-school-form__uploads-heading">Optional documents &amp; student photograph</p>
              <div className="gb-school-form__upload-grid">
                <UploadCard
                  name="dobProof"
                  label="Proof of date of birth"
                  hint="PDF, JPG or PNG · Optional (max 5 MB)"
                  accept=".pdf,image/jpeg,image/png,image/webp"
                  maxBytes={MAX_DOC_BYTES}
                  maxLabel="5 MB"
                />
                <UploadCard
                  name="aadhaarDoc"
                  label="Aadhaar"
                  hint="PDF, JPG or PNG · Optional (max 5 MB)"
                  accept=".pdf,image/jpeg,image/png,image/webp"
                  maxBytes={MAX_DOC_BYTES}
                  maxLabel="5 MB"
                />
                <UploadCard
                  name="tcDoc"
                  label="TC (Transfer Certificate)"
                  hint="PDF, JPG or PNG · Optional (max 5 MB)"
                  accept=".pdf,image/jpeg,image/png,image/webp"
                  maxBytes={MAX_DOC_BYTES}
                  maxLabel="5 MB"
                />
                <UploadCard
                  name="studentPhoto"
                  label="Student photograph"
                  hint="JPG, PNG or WebP · Max 200 KB"
                  accept="image/jpeg,image/png,image/webp"
                  maxBytes={MAX_PHOTO_BYTES}
                  maxLabel="200 KB"
                  imageOnly
                />
              </div>
            </div>
            <Field name="declarantName" label="Parent or guardian signing the declaration" required />
            <label className="gb-checkbox">
              <input name="declaration" type="checkbox" value="yes" required />
              <span>I confirm these details are accurate and agree to their use to process this application. I understand that submitting an application does not confirm a seat.<span className="gb-required-mark" aria-hidden="true"> *</span></span>
            </label>
          </fieldset>
        </>
      ) : isVisit ? (
        <>
          <div className="gb-form-grid">
            <Field name="name" label="Parent or guardian name" required />
            <Field name="childName" label="Child’s name" required />
            <Field name="childAge" label="Child’s age" required />
            <Field name="visitDate" label="Preferred visit date" type="date" required />
            <Field name="phone" label="Phone" type="tel" required />
            <Field name="email" label="Email" type="email" required />
            <Field
              name="address"
              label="Address"
              type="textarea"
              required
              fullWidth
              autoComplete="street-address"
              placeholder="House or flat number, street, area, city and PIN code"
            />
          </div>
          <Field name="message" label="Message or questions" type="textarea" required />
          <label className="gb-checkbox"><input type="checkbox" name="contactConsent" value="yes" required /> <span>I agree to be contacted about this enquiry.<span className="gb-required-mark" aria-hidden="true"> *</span></span></label>
        </>
      ) : (
        <>
          <div className="gb-form-grid">
            <Choice name="role" label="I am contacting as" initial={role} options={['Parent', 'Preschool', 'Weekend Club family', 'Collaborator', 'Applicant']} />
            <Field name="name" label="Name" required />
            <Field name="organisation" label={role === 'Preschool' ? 'Preschool name' : 'Organisation, if relevant'} required={role === 'Preschool'} />
            <Field name="phone" label="Phone" type="tel" required />
            <Field name="email" label="Email" type="email" required />
            <Field name="city" label="Area or city" />
            <Field name="childGrade" label="Child’s age or grade" />
            <Choice name="contactMethod" label="Preferred contact method" options={['Phone', 'Email', 'WhatsApp']} />
            {role === 'Applicant' && <Field name="roleInterest" label="Role or learning centre of interest" required />}
            {role === 'Applicant' && <Field name="qualifications" label="Experience and qualifications" type="textarea" />}
          </div>
          <fieldset className="gb-school-form__choices">
            <legend>Areas of interest</legend>
            {['Parent Circle', 'Little Circle', 'Weekend Club', 'Events', 'Partnerships'].map((option) => (
              <label className="gb-checkbox" key={option}>
                <input type="checkbox" name="interests" value={option} defaultChecked={option === interest} />
                {option}
              </label>
            ))}
          </fieldset>
          <Field name="message" label="Message or questions" type="textarea" />
          <label className="gb-checkbox"><input type="checkbox" name="contactConsent" value="yes" required /> <span>I agree to be contacted about this enquiry.<span className="gb-required-mark" aria-hidden="true"> *</span></span></label>
        </>
      )}
      {privacyUrl && <p><a href={privacyUrl} target="_blank" rel="noopener noreferrer">Read the school’s privacy notice</a></p>}
      {status === 'unavailable' && <p className="gb-school-form__error" role="alert">Your details could not be sent because the form is not connected yet.</p>}
      {status === 'failed' && <p className="gb-school-form__error" role="alert">Your details could not be sent. Please try again.</p>}
      <div className="gb-school-form__actions">
        {isApplication && step > 0 && <button type="button" className="gb-school-form__button gb-school-form__button--secondary" disabled={status === 'sending'} onClick={() => goToStep(step - 1)}>Back</button>}
        {isApplication && !isLastStep ? (
          <button type="button" className="gb-school-form__button" onClick={(event) => {
            const fields = event.currentTarget.form?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-application-step]:not([hidden]) :is(input, select, textarea)')
            for (const field of fields ?? []) {
              if (!field.reportValidity()) return
            }
            goToStep(step + 1)
          }}>Continue</button>
        ) : <button type="submit" className="gb-school-form__button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : isApplication ? 'Submit Application' : 'Send Enquiry'}</button>}
      </div>
    </form>
  )
}
