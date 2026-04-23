import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className="container">
          <div className="section-label">THE ORGANIZATION</div>
          <h1 className={styles.title}>ABOUT<br /><span className="text-gradient">NEMESIS</span></h1>
          <p className={styles.subtitle}>
            Building opportunities. Shaping champions.<br />
            Mumbai&apos;s next frontier in competitive esports.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div>
              <div className="section-label">OUR MISSION</div>
              <h2 className={styles.missionTitle}>
                Grassroots talent.<br />
                <span className="text-gradient">National stage.</span>
              </h2>
              <p className={styles.missionText}>
                NEMESIS ESPORTS was founded on a simple belief: India&apos;s best players shouldn&apos;t need to be
                famous to be competitive. We build the infrastructure — tournaments, broadcasts, platforms —
                so that anyone with skill can reach the national stage.
              </p>
              <p className={styles.missionText}>
                As the Technical Head of NEMESIS, we don&apos;t just organize events. We build media-grade
                productions that prove our capability with every frame we stream.
              </p>
            </div>

            <div className={styles.pillars}>
              {[
                { icon: '🏟️', title: 'PLATFORM',     desc: 'We create the arena — the infrastructure for competitive play to happen at scale.' },
                { icon: '🚀', title: 'PIPELINE',     desc: 'We identify raw talent at city and state level and funnel it toward national visibility.' },
                { icon: '📡', title: 'MEDIA ENGINE', desc: 'We produce broadcast-quality content that sponsors and fans want to be associated with.' },
              ].map(p => (
                <div key={p.title} className={`glass-card ${styles.pillarCard}`}>
                  <div className={styles.pillarIcon}>{p.icon}</div>
                  <div className={styles.pillarTitle}>{p.title}</div>
                  <div className={styles.pillarDesc}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider container" />

      {/* TECH PRODUCTION */}
      <section className={`section ${styles.tech}`}>
        <div className="container">
          <div className="section-label">TECHNICAL CAPABILITIES</div>
          <h2 className={styles.sectionTitle}>THE STANDARD WE SET</h2>
          <p className={styles.sectionSub}>Every NEMESIS event is a production, not just a game session.</p>

          <div className={styles.techGrid}>
            {[
              { title: 'BROADCAST', spec: 'OBS Studio', detail: 'Professional streaming software with full scene management, custom overlays, and transition effects.' },
              { title: 'RESOLUTION', spec: '1080p @ 60fps', detail: 'Crystal clear output ensuring sponsors logos and player names are always sharp on stream.' },
              { title: 'LATENCY', spec: '<2s Delay', detail: 'Ultra-low latency RTMP streaming so audiences watch almost in real-time.' },
              { title: 'OVERLAY', spec: 'Custom HUD', detail: 'Real-time leaderboard, kill feeds, and sponsor logo rotation built directly into the stream.' },
              { title: 'PLATFORMS', spec: 'YouTube + Twitch', detail: 'Simultaneous multi-platform streaming maximizing reach for every sponsor impression.' },
              { title: 'ANALYTICS', spec: 'Live Tracking', detail: 'Viewer counts, peak engagement times, and click-through rates measured and reported post-event.' },
            ].map(t => (
              <div key={t.title} className={`glass-card ${styles.techCard}`}>
                <div className={styles.techLabel}>{t.title}</div>
                <div className={styles.techSpec}>{t.spec}</div>
                <div className={styles.techDetail}>{t.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider container" />

      {/* VISION */}
      <section className={`section ${styles.vision}`}>
        <div className="container">
          <div className="section-label">THE ROADMAP</div>
          <h2 className={styles.sectionTitle}>WHERE WE&apos;RE GOING</h2>

          <div className={styles.timeline}>
            {[
              { year: 'YEAR 1', label: 'ESTABLISH AUTHORITY', desc: 'Launch NMN Season 1. Prove production quality. Build the email player database. Onboard founding sponsors.' },
              { year: 'YEAR 2', label: 'EXPAND GENRES', desc: 'VALORANT, CODM, Free Fire circuits. NMN data used as proof for bigger sponsors. Merchandise launch.' },
              { year: 'YEAR 3', label: 'BECOME AN ECOSYSTEM', desc: 'Talent signing, branded apparel, streaming partnerships. NEMESIS becomes a media property.' },
            ].map((t, i) => (
              <div key={t.year} className={styles.timelineItem}>
                <div className={styles.tlNum}>{String(i + 1).padStart(2,'0')}</div>
                <div className={styles.tlContent}>
                  <div className={styles.tlYear}>{t.year}</div>
                  <div className={styles.tlLabel}>{t.label}</div>
                  <div className={styles.tlDesc}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className={`section ${styles.contact}`}>
        <div className="container">
          <div className={`glass-card ${styles.contactCard}`}>
            <div className="section-label">GET IN TOUCH</div>
            <h2 className={styles.contactTitle}>COMMAND YOUR NEXT MOVE</h2>
            <div className={styles.contactLinks}>
              <a href="https://wa.me/918433518833" target="_blank" rel="noopener noreferrer" className="btn-primary">
                📞 +91 84335 18833
              </a>
              <a href="tel:+918104904202" className="btn-ghost">+91 81049 04202</a>
              <a href="mailto:nemesis.esports24@gmail.com" className="btn-ghost">nemesis.esports24@gmail.com</a>
              <a href="https://www.instagram.com/nemesis_og" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Instagram: @nemesis_og
              </a>
              <a href="https://www.youtube.com/@NemesisEsports-24" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                YouTube: @NemesisEsports-24
              </a>
              <a href="https://discord.gg/7y8mmQ5p" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Discord Server
              </a>
            </div>
            <div className={styles.contactLocation}>📍 Mumbai, India</div>
          </div>
        </div>
      </section>
    </div>
  )
}
