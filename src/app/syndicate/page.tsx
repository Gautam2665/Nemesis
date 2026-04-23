import Link from 'next/link'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import styles from './page.module.css'

const tiers = [
  {
    name: 'TITLE SPONSOR',
    price: '₹5,00,000',
    slots: '1 Exclusive Slot',
    highlight: true,
    perks: [
      '"Powered by [Brand]" — naming rights across ALL materials',
      'Primary LED stage presence at Grand LAN Finale',
      '20 co-branded Instagram Reels',
      '150 player engagement touchpoints',
      'Logo on OBS overlay during LIVE STREAM (premium)',
      'Dedicated branded content series',
      'Full post-event Data & Insights Report',
    ],
  },
  {
    name: 'SPONSOR',
    price: '₹2,50,000',
    slots: '2 Slots Available',
    highlight: false,
    perks: [
      'Major logo on all event graphics & materials',
      '12 co-branded Instagram Reels',
      '80 player engagement touchpoints',
      'Secondary logo on live stream overlay',
      'Social media mention during key rounds',
    ],
  },
  {
    name: 'ASSOCIATE SPONSOR',
    price: '₹1,20,000',
    slots: '5 Slots Available',
    highlight: false,
    perks: [
      'Logo on all posters, banners & social graphics',
      '3 co-branded Instagram Reels',
      '10 player feedback/survey entries',
      'Logo on stream lower-thirds',
      'Digital appreciation certificate',
    ],
  },
  {
    name: 'SUPPORTING SPONSOR',
    price: '₹50,000',
    slots: 'Unlimited Slots',
    highlight: false,
    perks: [
      'Logo on final event creatives',
      '3 Instagram Story mentions',
      'Digital appreciation certificate',
    ],
  },
]

const addOns = [
  { name: 'Giveaway Partner',      price: '₹80,000', desc: 'Product giveaways to tournament participants with branding.' },
  { name: 'MVP Award Sponsor',     price: '₹60,000', desc: 'Your brand names the MVP award at the Grand Finale.' },
  { name: 'Content Series Partner',price: '₹1,00,000', desc: 'Dedicated branded content series across all platforms.' },
]

export default function SyndicatePage() {
  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className="section-label">FOR BRANDS & PARTNERS</div>
          <h1 className={styles.title}>
            NEMESIS ISN&apos;T JUST AN ORG.<br />
            <span className="text-gradient">IT&apos;S A MEDIA ENGINE.</span>
          </h1>
          <p className={styles.subtitle}>
            5,000+ competitive players. 26,500+ followers. ₹5,00,000 in prize pools.
            <br />Your brand doesn&apos;t just sponsor a tournament — it powers a movement.
          </p>
        </div>
      </section>

      {/* ── AUDIENCE DATA ── */}
      <section className={`section ${styles.audience}`}>
        <div className="container">
          <div className="section-label">AUDIENCE INTELLIGENCE</div>
          <h2 className={styles.sectionTitle}>THE COMMUNITY YOUR BRAND NEEDS</h2>

          <div className={styles.audienceGrid}>
            {[
              { num: 5000,   suf: '+', label: 'Active Competitive Players', sub: 'Pan-India' },
              { num: 26500,  suf: '+', label: 'Instagram Followers',        sub: '@NEMESIS_ESPORTS' },
              { num: 1024,   suf: '',  label: 'Tournament Team Slots',      sub: 'NMN Season 1' },
              { num: 50000,  suf: '+', label: 'Projected Impressions',      sub: 'BGMI Fanbase Target' },
            ].map(a => (
              <div key={a.label} className={`glass-card ${styles.audienceStat}`}>
                <div className={styles.audNum}>
                  <AnimatedCounter target={a.num} suffix={a.suf} />
                </div>
                <div className={styles.audLabel}>{a.label}</div>
                <div className={styles.audSub}>{a.sub}</div>
              </div>
            ))}
          </div>

          <div className={styles.demoBadges}>
            <span className="badge badge-orange">AGE: 16–30</span>
            <span className="badge badge-orange">FORMAT: MOBILE-FIRST</span>
            <span className="badge badge-orange">PROFILE: COMPETITIVE GAMERS</span>
            <span className="badge badge-orange">REACH: PAN-INDIA</span>
            <span className="badge badge-orange">PLATFORM: DIGITAL-NATIVE</span>
          </div>
        </div>
      </section>

      {/* ── TIERS ── */}
      <section className={`section ${styles.tiersSection}`}>
        <div className="container">
          <div className="section-label">PARTNERSHIP TIERS</div>
          <h2 className={styles.sectionTitle}>CHOOSE YOUR COMMAND LEVEL</h2>
          <p className={styles.sectionSub}>Every tier delivers real, measurable visibility. Hover to see the full package.</p>

          <div className={styles.tiersGrid}>
            {tiers.map(t => (
              <div key={t.name} className={`${styles.tierCard} ${t.highlight ? styles.tierHighlight : ''}`}>
                {t.highlight && <div className={styles.tierBestBadge}>RECOMMENDED</div>}
                <div className={styles.tierName}>{t.name}</div>
                <div className={styles.tierPrice}>{t.price}</div>
                <div className={styles.tierSlots}>{t.slots}</div>
                <ul className={styles.tierPerks}>
                  {t.perks.map(p => (
                    <li key={p} className={styles.perk}>
                      <span className={styles.perkCheck}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <a href={`mailto:nemesis.esports24@gmail.com?subject=Sponsorship Inquiry — ${t.name}`} className={t.highlight ? 'btn-primary' : 'btn-ghost'} style={{marginTop:'auto',justifyContent:'center'}}>
                  INQUIRE NOW
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADD-ONS ── */}
      <section className={`section ${styles.addons}`}>
        <div className="container">
          <div className="section-label">ADD-ON PACKAGES</div>
          <h2 className={styles.sectionTitle}>AMPLIFY YOUR IMPACT</h2>
          <div className={styles.addonGrid}>
            {addOns.map(a => (
              <div key={a.name} className={`glass-card ${styles.addonCard}`}>
                <div className={styles.addonName}>{a.name}</div>
                <div className={styles.addonPrice}>{a.price}</div>
                <div className={styles.addonDesc}>{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT + QR DECK ── */}
      <section className={`section ${styles.contact}`}>
        <div className="container">
          <div className={styles.contactInner}>
            <div>
              <div className="section-label">READY TO PARTNER?</div>
              <h2 className={styles.contactTitle}>LET&apos;S BUILD<br /><span className="text-gradient">SOMETHING ICONIC.</span></h2>
              <p className={styles.contactSub}>
                Reach out directly. We move fast, we deliver on everything we commit to.
              </p>

              <div className={styles.contactButtons}>
                <a href="https://wa.me/918433518833" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  📞 WHATSAPP: +91 84335 18833
                </a>
                <a href="tel:+918104904202" className="btn-ghost">
                  +91 81049 04202
                </a>
                <a href="mailto:nemesis.esports24@gmail.com" className="btn-ghost">
                  ✉ nemesis.esports24@gmail.com
                </a>
              </div>
            </div>

            <div className={styles.deckCta}>
              <div className={`glass-card ${styles.deckCard}`}>
                <div className={styles.deckTitle}>ACCESS THE SPONSOR DECK</div>
                <div className={styles.deckSub}>
                  Full data package, projected analytics, post-event report preview,
                  and interactive tier breakdown — exclusive to our partners.
                </div>
                <Link href="/syndicate/deck" className="btn-primary" style={{justifyContent:'center',marginTop:24}}>
                  🔐 ENTER SPONSOR DECK →
                </Link>
                <div className={styles.deckNote}>
                  Also accessible via QR code on the physical pamphlet
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
