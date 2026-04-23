import Link from 'next/link'
import Image from 'next/image'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import CountdownTimer from '@/components/ui/CountdownTimer'
import GlitchText from '@/components/ui/GlitchText'
import { supabasePublic } from '@/lib/supabase-server'
import styles from './page.module.css'

export default async function NexusPage() {
  const registrationClose = '2026-07-01T00:00:00+05:30'

  // Pull live registration count from Supabase
  const { count } = await supabasePublic
    .from('registrations')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'confirmed')

  const slotsRegistered = count ?? 0

  return (
    <div className={styles.page}>

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <video autoPlay muted loop playsInline className={styles.heroVideo} poster="/hero-poster.jpg">
            <source src="/hero-reel.mp4" type="video/mp4" />
          </video>
          <div className={styles.heroOverlay} />
          <div className={styles.scanline} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroEyebrow}>
            <span className="badge badge-lime">
              <span className="live-dot" /> NMN SEASON 1 — BGMI
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            NEMESIS
            <br />
            <GlitchText text="DOMINANCE DEFINED" className={styles.heroGlitch} />
          </h1>

          <p className={styles.heroSub}>
            India&apos;s most technically credible esports organization.<br />
            Building opportunities. Shaping champions.
          </p>

          <div className={styles.heroCtas}>
            <Link href="/arena" className="btn-primary">
              ⚔ ENTER THE ARENA
            </Link>
            <Link href="/syndicate" className="btn-ghost">
              PARTNER WITH US →
            </Link>
          </div>

          <div className={styles.heroTimer}>
            <CountdownTimer targetDate={registrationClose} label="REGISTRATION CLOSES IN" />
          </div>
        </div>

        <div className={styles.heroScroll}>
          <span className={styles.scrollLine} />
          <span className={styles.scrollLabel}>SCROLL</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={`section ${styles.stats}`}>
        <div className="container">
          <div className={styles.statsGrid}>
            {[
              { value: 1024,   prefix: '',  suffix: '',  label: 'TOURNAMENT TEAMS',    sublabel: 'NMN SEASON 1' },
              { value: 500000, prefix: '₹', suffix: '',  label: 'PRIZE POOL',          sublabel: 'GRAND FINALS' },
              { value: 26500,  prefix: '',  suffix: '+', label: 'COMMUNITY FOLLOWERS', sublabel: '@NEMESIS_ESPORTS' },
              { value: 5000,   prefix: '',  suffix: '+', label: 'ACTIVE PLAYERS',      sublabel: 'PAN-INDIA' },
            ].map(s => (
              <div key={s.label} className={`glass-card stat-card ${styles.statItem}`}>
                <div className="stat-number">
                  <AnimatedCounter target={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <div className="stat-label">{s.label}</div>
                <div className={styles.statSub}>{s.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider container" />

      {/* ── FEATURED TOURNAMENT ── */}
      <section className={`section ${styles.featured}`}>
        <div className="container">
          <div className="section-label">FEATURED EVENT</div>
          <div className={styles.tourneyCard}>
            <div className={styles.tourneyLeft}>
              <Image src="/logos/nmn-logo.jpg" alt="NMN" width={160} height={160} className={styles.nmnLogo} />
              <div className={styles.tourneyMeta}>
                <span className="badge badge-lime"><span className="live-dot" />REGISTRATION OPEN</span>
                <h2 className={styles.tourneyTitle}>NEMESIS MUMBAI<br />NATIONAL SERIES</h2>
                <p className={styles.tourneyGame}>BATTLEGROUNDS MOBILE INDIA — SEASON 1</p>
              </div>
            </div>

            <div className={styles.tourneyRight}>
              <div className={styles.tourneyStats}>
                <div>
                  <div className={styles.prizeNum}>₹5,00,000</div>
                  <div className={styles.prizeLabel}>TOTAL PRIZE POOL</div>
                </div>
                <div>
                  <div className={styles.prizeNum}>1,024</div>
                  <div className={styles.prizeLabel}>MAX TEAMS</div>
                </div>
                <div>
                  <div className={styles.prizeNum}>MUMBAI</div>
                  <div className={styles.prizeLabel}>GRAND FINALE</div>
                </div>
              </div>

              <div className={styles.slotWrap}>
                <div className={styles.slotTop}>
                  <span className={styles.slotText}>SLOTS FILLED</span>
                  <span className={styles.slotCount}>{slotsRegistered} / 1,024</span>
                </div>
                <div className="progress-bar-track">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${(slotsRegistered / 1024) * 100}%` }}
                  />
                </div>
                <div className={styles.slotPct}>
                  {Math.round((slotsRegistered / 1024) * 100)}% capacity filled
                </div>
              </div>

              <div className={styles.tourneyCtas}>
                <Link href="/arena" className="btn-primary">⚔ REGISTER NOW</Link>
                <Link href="/arena" className="btn-ghost">VIEW BRACKET →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider container" />

      {/* ── THE STANDARD WE SET (Archive / Legacy) ── */}
      <section className={`section ${styles.legacy}`}>
        <div className="container">
          <div className="section-label">THE STANDARD WE SET</div>
          <h2 className={styles.legacyTitle}>Production. Precision. <span className="text-gradient">Proof.</span></h2>
          <p className={styles.legacySub}>
            We don&apos;t just run tournaments — we engineer broadcast-grade competitive experiences.
            Every event is a technical showcase, not just a gaming session.
          </p>

          <div className={styles.legacyGrid}>
            <div className={`glass-card ${styles.legacyReel}`}>
              <div className={styles.reelPlaceholder}>
                <div className={styles.reelPlay}>▶</div>
                <div className={styles.reelLabel}>EVENT HYPE REEL</div>
                <div className={styles.reelSub}>Drop hero-reel.mp4 into /public</div>
              </div>
            </div>

            <div className={styles.techSpecs}>
              <div className={`glass-card ${styles.specCard}`}>
                <div className={styles.specTitle}>PRODUCTION STACK</div>
                {[
                  ['BROADCAST', 'OBS Studio — Professional Streaming'],
                  ['RESOLUTION', '1080p @ 60fps'],
                  ['LATENCY', '<2 Second Ultra-Low Delay'],
                  ['PROTOCOL', 'RTMP to YouTube / Twitch'],
                  ['OVERLAY', 'Custom HUD — Real-time Data'],
                  ['ANALYTICS', 'Live Viewer & Engagement Tracking'],
                ].map(([k, v]) => (
                  <div key={k} className={styles.specRow}>
                    <span className={styles.specKey}>{k}</span>
                    <span className={styles.specVal}>{v}</span>
                  </div>
                ))}
              </div>

              <div className={`glass-card ${styles.milestoneCard}`}>
                <div className={styles.milestone}>
                  <span className={styles.msNum}>01</span>
                  <div>
                    <div className={styles.msTitle}>FOUNDING MILESTONE</div>
                    <div className={styles.msSub}>First competitive event organized by NEMESIS ESPORTS. The standard was set here.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider container" />

      {/* ── COMMUNITY ── */}
      <section className={`section ${styles.community}`}>
        <div className="container">
          <div className={styles.communityInner}>
            <div>
              <div className="section-label">THE COMMUNITY</div>
              <h2 className={styles.communityTitle}>
                <AnimatedCounter target={26500} suffix="+" /> Strong<br />
                <span className="text-gradient">And Growing Fast.</span>
              </h2>
              <p className={styles.communitySub}>
                16–30 year old competitive gamers. Mobile-first. Digital-native.
                The exact audience your brand needs to reach.
              </p>
              <div className={styles.communityActions}>
                <a href="https://www.instagram.com/nemesis_og" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  FOLLOW @NEMESIS_OG
                </a>
                <Link href="/syndicate" className="btn-ghost">
                  VIEW AUDIENCE DATA →
                </Link>
              </div>
            </div>

            <div className={styles.communityStats}>
              {[
                { num: '26.5K', label: 'Instagram Followers' },
                { num: '5K+',   label: 'Active Players' },
                { num: '16–30', label: 'Core Age Group' },
                { num: '100%',  label: 'Digital-Native' },
              ].map(s => (
                <div key={s.label} className={`glass-card ${styles.commStat}`}>
                  <div className={styles.commNum}>{s.num}</div>
                  <div className={styles.commLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SPONSOR CTA ── */}
      <section className={styles.sponsorCta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaText}>
              <div className="section-label">FOR BRANDS</div>
              <h2 className={styles.ctaTitle}>NEMESIS IS A MEDIA ENGINE.</h2>
              <p className={styles.ctaSub}>₹5,00,000 prize pool. 5,000+ players. 26,500+ followers. This is your brand&apos;s next campaign.</p>
            </div>
            <Link href="/syndicate" className="btn-primary" style={{ fontSize: '0.8rem', padding: '18px 40px' }}>
              EXPLORE PARTNERSHIPS →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
