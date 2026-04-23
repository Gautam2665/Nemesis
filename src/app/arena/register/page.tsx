'use client'
import { useState } from 'react'
import Link from 'next/link'
import styles from './page.module.css'

interface FormData {
  playerName: string
  email: string
  phone: string
  gameUid: string
  teamName: string
  agreeTerms: boolean
}

interface FormErrors {
  playerName?: string
  email?: string
  phone?: string
  gameUid?: string
  agreeTerms?: string
}

const TOURNAMENT_ID = 'nmn-season-1'

export default function RegisterPage() {
  const [form, setForm] = useState<FormData>({
    playerName: '',
    email: '',
    phone: '',
    gameUid: '',
    teamName: '',
    agreeTerms: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [result, setResult] = useState<{ slotNumber?: number; message?: string; error?: string } | null>(null)

  const validate = (): boolean => {
    const newErrors: FormErrors = {}
    if (!form.playerName.trim() || form.playerName.length < 2) newErrors.playerName = 'Enter your IGN (minimum 2 characters)'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Enter a valid email address'
    if (!form.phone.match(/^[6-9]\d{9}$/)) newErrors.phone = 'Enter a valid 10-digit Indian mobile number'
    if (!form.gameUid.trim()) newErrors.gameUid = 'Enter your BGMI Player UID'
    if (!form.agreeTerms) newErrors.agreeTerms = 'You must agree to the rules to participate'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name as keyof FormErrors]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, tournamentId: TOURNAMENT_ID }),
      })
      const data = await res.json()
      if (res.ok) {
        setResult(data)
        setStatus('success')
      } else {
        setResult({ error: data.error ? JSON.stringify(data.error) : 'Registration failed. Try again.' })
        setStatus('error')
      }
    } catch {
      setResult({ error: 'Network error. Check your connection and try again.' })
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.successWrap}>
            <div className={styles.successIcon}>⚔</div>
            <div className={styles.successTag}>SLOT CONFIRMED</div>
            <h1 className={styles.successTitle}>
              YOU&apos;RE IN,<br /><span className="text-gradient">{form.playerName.toUpperCase()}</span>
            </h1>
            <div className={styles.slotBox}>
              <div className={styles.slotLabel}>YOUR SLOT NUMBER</div>
              <div className={styles.slotNum}>#{String(result?.slotNumber ?? 0).padStart(4, '0')}</div>
            </div>
            <p className={styles.successMsg}>
              🎯 Your <strong>Digital Combat Pass</strong> is on its way to <strong>{form.email}</strong>.<br />
              Check your inbox (and spam folder) within the next 5 minutes.
            </p>
            <div className={styles.successActions}>
              <Link href="/leaderboard" className="btn-primary">VIEW LEADERBOARD</Link>
              <Link href="/arena" className="btn-ghost">BACK TO ARENA →</Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className="section-label">NMN SEASON 1 — BGMI</div>
          <h1 className={styles.title}>REGISTER<br /><span className="text-gradient">YOUR TEAM</span></h1>
          <p className={styles.subtitle}>
            Secure your slot to the Nemesis Mumbai National Series.<br />
            <strong style={{ color: 'var(--nemesis-orange)' }}>1,024 slots. First come, first serve.</strong>
          </p>
        </div>
      </section>

      <section className={`section ${styles.formSection}`}>
        <div className="container">
          <div className={styles.grid}>

            {/* Form */}
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.formHeader}>
                <span className="badge badge-lime"><span className="live-dot" />REGISTRATION OPEN</span>
                <div className={styles.formTitle}>PLAYER REGISTRATION</div>
                <div className={styles.formSub}>Fill in your details below. All fields are required.</div>
              </div>

              {/* Player IGN */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="playerName">
                  IN-GAME NAME (IGN) <span className={styles.req}>*</span>
                </label>
                <input
                  id="playerName"
                  name="playerName"
                  type="text"
                  className={`${styles.input} ${errors.playerName ? styles.inputError : ''}`}
                  placeholder="e.g. PHANTOM_X"
                  value={form.playerName}
                  onChange={handleChange}
                  maxLength={50}
                  autoComplete="nickname"
                />
                {errors.playerName && <span className={styles.error}>{errors.playerName}</span>}
              </div>

              {/* Email */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  EMAIL ADDRESS <span className={styles.req}>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                <span className={styles.hint}>Your Digital Combat Pass will be sent here</span>
                {errors.email && <span className={styles.error}>{errors.email}</span>}
              </div>

              {/* Phone */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">
                  WHATSAPP / PHONE <span className={styles.req}>*</span>
                </label>
                <div className={styles.phoneWrap}>
                  <span className={styles.phonePrefix}>+91</span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className={`${styles.input} ${styles.phoneInput} ${errors.phone ? styles.inputError : ''}`}
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={10}
                    autoComplete="tel"
                  />
                </div>
                {errors.phone && <span className={styles.error}>{errors.phone}</span>}
              </div>

              {/* BGMI UID */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="gameUid">
                  BGMI PLAYER UID <span className={styles.req}>*</span>
                </label>
                <input
                  id="gameUid"
                  name="gameUid"
                  type="text"
                  className={`${styles.input} ${errors.gameUid ? styles.inputError : ''}`}
                  placeholder="e.g. 5123456789"
                  value={form.gameUid}
                  onChange={handleChange}
                  autoComplete="off"
                  spellCheck={false}
                />
                <span className={styles.hint}>Found in BGMI → Profile → Copy UID</span>
                {errors.gameUid && <span className={styles.error}>{errors.gameUid}</span>}
              </div>

              {/* Team Name (optional) */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="teamName">
                  TEAM NAME <span className={styles.optional}>(OPTIONAL)</span>
                </label>
                <input
                  id="teamName"
                  name="teamName"
                  type="text"
                  className={styles.input}
                  placeholder="e.g. Shadow Squad"
                  value={form.teamName}
                  onChange={handleChange}
                  maxLength={40}
                />
              </div>

              {/* Terms */}
              <div className={styles.field}>
                <label className={styles.checkLabel}>
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={form.agreeTerms}
                    onChange={handleChange}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkText}>
                    I agree to the tournament rules and code of conduct. I confirm all information provided is accurate.
                  </span>
                </label>
                {errors.agreeTerms && <span className={styles.error}>{errors.agreeTerms}</span>}
              </div>

              {/* Server error */}
              {status === 'error' && result?.error && (
                <div className={styles.serverError}>
                  ⚠ {result.error}
                </div>
              )}

              <button
                type="submit"
                className={`btn-primary ${styles.submitBtn}`}
                disabled={status === 'loading'}
              >
                {status === 'loading' ? (
                  <><span className={styles.spinner} /> SECURING YOUR SLOT...</>
                ) : (
                  <>⚔ CONFIRM REGISTRATION</>
                )}
              </button>
            </form>

            {/* Info panel */}
            <div className={styles.info}>
              <div className={`glass-card ${styles.infoCard}`}>
                <div className={styles.infoTitle}>NMN SEASON 1</div>
                <div className={styles.infoRows}>
                  {[
                    ['GAME',        'BGMI (Battlegrounds Mobile India)'],
                    ['FORMAT',      'Online → Grand LAN Finale, Mumbai'],
                    ['PRIZE POOL',  '₹5,00,000'],
                    ['TOTAL TEAMS', '1,024 Slots'],
                    ['STAGES',      '6 Stages (Prelims → Grand Finals)'],
                    ['ORGANISER',   'NEMESIS ESPORTS'],
                  ].map(([k, v]) => (
                    <div key={k} className={styles.infoRow}>
                      <span className={styles.infoKey}>{k}</span>
                      <span className={styles.infoVal}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`glass-card ${styles.infoCard}`}>
                <div className={styles.infoTitle}>WHAT YOU GET</div>
                <ul className={styles.perks}>
                  {[
                    '🎖 Digital Combat Pass via email',
                    '⚔ Unique Slot Number assignment',
                    '📊 Access to live match leaderboard',
                    '📍 Match schedule & bracket updates',
                    '🏆 Shot at ₹5,00,000 prize pool',
                  ].map(p => (
                    <li key={p} className={styles.perk}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.contact}>
                <div className={styles.contactTitle}>NEED HELP?</div>
                <a href="https://wa.me/918433518833" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                  📞 WhatsApp: +91 84335 18833
                </a>
                <a href="mailto:nemesis.esports24@gmail.com" className={styles.contactLink}>
                  ✉ nemesis.esports24@gmail.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
