'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import styles from './Navbar.module.css'

const links = [
  { href: '/',            label: 'NEXUS' },
  { href: '/arena',       label: 'ARENA' },
  { href: '/leaderboard', label: 'LEADERBOARD' },
  { href: '/syndicate',   label: 'SYNDICATE' },
  { href: '/about',       label: 'ABOUT' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setOpen(false) }, [pathname])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Image src="/logos/nemesis-emblem.webp" alt="NEMESIS" width={36} height={36} />
          <span className={styles.logoText}>NEMESIS</span>
          <span className={styles.logoSub}>ESPORTS</span>
        </Link>

        {/* Desktop links */}
        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`${styles.link} ${isActive(l.href) ? styles.active : ''}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className={styles.actions}>
          <Link href="/arena" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.65rem' }}>
            REGISTER NOW
          </Link>
          <button
            className={styles.burger}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={open ? styles.burgerOpen : ''} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className={styles.mobile}>
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.mobileLink} ${isActive(l.href) ? styles.mobileLinkActive : ''}`}
              onClick={() => setOpen(false)}
            >
              {isActive(l.href) && <span className={styles.mobileActiveDot} />}
              {l.label}
            </Link>
          ))}
          <Link
            href="/arena"
            className="btn-primary"
            style={{ margin: '16px 24px 24px', justifyContent: 'center' }}
          >
            REGISTER NOW
          </Link>
        </div>
      )}
    </nav>
  )
}
