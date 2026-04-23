import Link from 'next/link'
import { supabasePublic } from '@/lib/supabase-server'
import styles from './page.module.css'

const MAX_SLOTS = 1024

export default async function LeaderboardPage() {
  // Fetch all confirmed registrations, ordered by slot number
  const { data: players, count } = await supabasePublic
    .from('registrations')
    .select('slot_number, player_name, team_name, created_at', { count: 'exact' })
    .eq('status', 'confirmed')
    .order('slot_number', { ascending: true })

  const slotsUsed = count ?? 0
  const pct = Math.round((slotsUsed / MAX_SLOTS) * 100)

  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className="section-label">NMN SEASON 1 — BGMI</div>
          <h1 className={styles.title}>
            REGISTERED<br /><span className="text-gradient">COMBATANTS</span>
          </h1>
          <p className={styles.heroSub}>
            Every slot claimed. Every team confirmed. The war room is filling up.
          </p>
        </div>
      </section>

      {/* ── LIVE SLOT METER ── */}
      <section className={styles.meterSection}>
        <div className="container">
          <div className={styles.meterCard}>
            <div className={styles.meterTop}>
              <div className={styles.meterLeft}>
                <span className="badge badge-lime"><span className="live-dot" />REGISTRATION LIVE</span>
                <div className={styles.meterCount}>
                  <span className={styles.meterNum}>{slotsUsed.toLocaleString('en-IN')}</span>
                  <span className={styles.meterOf}>/ {MAX_SLOTS.toLocaleString('en-IN')} SLOTS CLAIMED</span>
                </div>
              </div>
              <div className={styles.meterPct}>{pct}%</div>
            </div>
            <div className="progress-bar-track" style={{ height: 10, marginTop: 16 }}>
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className={styles.meterBottom}>
              <span className={styles.meterRemain}>{(MAX_SLOTS - slotsUsed).toLocaleString('en-IN')} slots remaining</span>
              <Link href="/arena/register" className="btn-primary" style={{ fontSize: '0.75rem', padding: '12px 28px' }}>
                ⚔ SECURE YOUR SLOT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── PLAYERS TABLE ── */}
      <section className={`section ${styles.tableSection}`}>
        <div className="container">
          <div className={styles.tableHeader}>
            <div className="section-label">ACTIVE ROSTER</div>
            <h2 className={styles.tableTitle}>CONFIRMED TEAMS</h2>
          </div>

          {(!players || players.length === 0) ? (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>⚔</div>
              <div className={styles.emptyTitle}>NO REGISTRATIONS YET</div>
              <p className={styles.emptySub}>Be the first commander to claim a slot.</p>
              <Link href="/arena/register" className="btn-primary">REGISTER NOW</Link>
            </div>
          ) : (
            <div className={styles.tableWrap}>
              {/* Table header */}
              <div className={styles.tableHead}>
                <div className={styles.colSlot}>SLOT</div>
                <div className={styles.colName}>COMMANDER</div>
                <div className={styles.colTeam}>SQUAD</div>
                <div className={styles.colTime}>ENLISTED</div>
              </div>

              {/* Rows */}
              <div className={styles.tableBody}>
                {players.map((p, i) => {
                  const enlistedAt = new Date(p.created_at)
                  const formatted = enlistedAt.toLocaleDateString('en-IN', {
                    day: '2-digit', month: 'short', year: 'numeric',
                  })
                  const isTop3 = i < 3
                  return (
                    <div
                      key={p.slot_number}
                      className={`${styles.tableRow} ${isTop3 ? styles.rowTop3 : ''}`}
                    >
                      <div className={styles.colSlot}>
                        <span className={`${styles.slot} ${isTop3 ? styles.slotTop : ''}`}>
                          #{String(p.slot_number).padStart(4, '0')}
                        </span>
                      </div>
                      <div className={styles.colName}>
                        <span className={styles.playerName}>{p.player_name}</span>
                      </div>
                      <div className={styles.colTeam}>
                        <span className={styles.teamName}>{p.team_name || '—'}</span>
                      </div>
                      <div className={styles.colTime}>
                        <span className={styles.timeVal}>{formatted}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className={styles.bottomCta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div>
              <div className={styles.ctaTitle}>STILL {(MAX_SLOTS - slotsUsed).toLocaleString('en-IN')} SLOTS LEFT</div>
              <div className={styles.ctaSub}>Secure your place before registration closes.</div>
            </div>
            <Link href="/arena/register" className="btn-primary">
              ⚔ REGISTER YOUR TEAM
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
