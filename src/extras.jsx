// Client additions on top of the reference card.
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import invite from './invite.js'

/* ॥ ॐ श्री गणेशाय नमः ॥ */
export function Shloka({ className = '' }) {
  return <p className={`shloka ${className}`} lang="hi">{invite.shloka}</p>
}

/* Monogram (client sketch): Hindi "अ" whose upright stroke is also the left leg of the English "A". */
const A_DEVA = `M309 71Q244 71 195.5 103.5Q147 136 109.0 190.5Q71 245 36 311L74 333Q100 286 127.5 242.5Q155 199 191.0 171.5Q227 144 279 144Q312 144 341.5 158.5Q371 173 390.0 199.0Q409 225 409 260Q409 297 384.5 316.0Q360 335 327 335Q299 335 269.0 323.5Q239 312 216 301L173 374Q200 389 232.5 401.0Q265 413 299 413Q304 413 308 413Q335 430 349.0 453.5Q363 477 363 501Q363 527 347.0 544.0Q331 561 296 561Q268 561 224.0 547.5Q180 534 139 508L95 583Q139 609 183.5 621.0Q228 633 260 633Q306 633 338.0 613.5Q370 594 390.0 564.0Q410 534 419.5 502.5Q429 471 429 447Q429 431 424.0 413.0Q419 395 400 374Q406 369 413 360Q430 341 452.5 326.0Q475 311 519 311Q574 311 612 344L614 545H507L473 610V620H781L815 555V545H698L700 -10H690L610 42L611 243Q603 240 594.0 239.0Q585 238 575 238Q547 238 519.5 248.0Q492 258 472 271L468 269Q474 255 476.5 240.5Q479 226 479 213Q479 172 456.5 140.0Q434 108 396.0 89.5Q358 71 309 71Z`
export function AMonogram({ className = '', color = '#6b0b22' }) {
  return (
    <svg className={`amono ${className}`} viewBox="66 200 1140 680" role="img" aria-label="अ A">
      <g fill={color}>
        <path transform="translate(50 855) scale(1 -1)" d={A_DEVA} />
        <path d="M700 258 L766 258 L1138 855 L1068 855 Z" />
        <path d="M1016 842 H1184 V857 H1016 Z" />
        <path d="M742 628 H946 V652 H742 Z" />
      </g>
    </svg>
  )
}

/* "Tap to continue" hint for the intro screens. */
export function TapHint({ show, className = '' }) {
  return (
    <motion.p
      className={`tap-hint label ${className}`}
      initial={{ opacity: 0 }}
      animate={show ? { opacity: [0.55, 1, 0.55], y: [0, -4, 0] } : { opacity: 0 }}
      transition={show ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
      aria-hidden={!show}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.9-2.5L4.3 15a1.5 1.5 0 0 1 2.3-1.9L9 15" /></svg>
      Tap to continue
    </motion.p>
  )
}

/* Hero mark between the names and the art: briefcase · dotted line · stethoscope (no words). */
export function CoupleMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 40" fill="none" aria-hidden="true">
      <g stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".85">
        <rect x="27" y="14" width="26" height="17" rx="2.5" />
        <path d="M35 14v-3.2a1.6 1.6 0 0 1 1.6-1.6h6.8a1.6 1.6 0 0 1 1.6 1.6V14" />
        <path d="M27 21.5h26M38 21.5v2.6h4v-2.6" />
        <path d="M74 20h52" strokeDasharray="1 6" opacity=".7" />
        <path d="M100 25.5c-3.6-2.6-6.5-4.9-6.5-7.6a3.3 3.3 0 0 1 6.5-.9 3.3 3.3 0 0 1 6.5.9c0 2.7-2.9 5-6.5 7.6Z" fill="var(--gold)" fillOpacity=".25" />
        <path d="M151 7.5v7a7 7 0 0 0 14 0v-7" />
        <path d="M149 7.5h4M163 7.5h4" />
        <path d="M158 21.5v3.5a6.5 6.5 0 0 0 13 0v-3" />
        <circle cx="171" cy="19.4" r="2.8" fill="var(--gold)" fillOpacity=".2" />
      </g>
    </svg>
  )
}

/* "3 days to go" — counted in calendar days (India time), changes every day. */
const IST = 5.5 * 3600e3
const dayNo = (ms) => Math.floor((ms + IST) / 864e5)
function nowMs() {
  const q = new URLSearchParams(location.search).get('cdnow') // test hook: ?cdnow=2026-12-13T10:00:00%2B05:30
  return q ? Date.parse(q) : Date.now()
}
function daysLeft() {
  return dayNo(Date.parse(invite.event.dateISO + '+05:30')) - dayNo(nowMs())
}
export function DaysToGo() {
  const [d, setD] = useState(daysLeft)
  useEffect(() => {
    const t = setInterval(() => setD(daysLeft()), 60e3)
    return () => clearInterval(t)
  }, [])
  let big, text, sub
  if (d > 1) { big = d; text = 'days to go' }
  else if (d === 1) { big = 1; text = 'day to go'; sub = 'See you tomorrow!' }
  else if (d === 0) { text = 'Today is the day!' }
  else { text = 'Thank you for your blessings' }
  return (
    <motion.div
      className="dtg"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {big != null ? (
        <>
          <span className="dtg-medal"><span className="dtg-num">{big}</span></span>
          <p className="dtg-text">{text}</p>
        </>
      ) : (
        <p className="dtg-text dtg-only">{text}</p>
      )}
      {sub && <p className="dtg-sub">{sub}</p>}
    </motion.div>
  )
}

/* RSVP contacts: name + relation, call and WhatsApp. */
const WA_ICON = 'M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.07.89.9-2.99-.2-.31a8.1 8.1 0 0 1 6.8-12.48Zm-3.4 4.17c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.12.17 1.75 2.8 4.32 3.81 2.13.84 2.57.67 3.03.63.46-.04 1.49-.61 1.7-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29-.25-.13-1.49-.74-1.72-.82-.23-.09-.4-.13-.57.12-.17.25-.65.82-.8.99-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.49-1.4-1.74-.14-.25-.01-.38.11-.51.11-.11.25-.29.38-.44.12-.14.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.37-.78-1.87-.2-.48-.41-.42-.57-.43h-.52Z'
export function RsvpContacts() {
  const list = invite.rsvp.contacts.filter((c) => c.phone)
  if (!list.length) return null
  return (
    <div className="rsvp-contacts">
      <p className="label rsvp-contacts-title">For RSVP &amp; queries</p>
      {list.map((c) => {
        const digits = c.phone.replace(/\D/g, '')
        return (
          <div className="rsvp-person" key={digits}>
            <div className="rsvp-person-who">
              <span className="rsvp-person-name">{c.name}</span>
              <span className="rsvp-person-rel">{c.relation}</span>
            </div>
            <div className="rsvp-person-acts">
              <a href={`tel:+${digits}`} className="rsvp-act">{c.phone}</a>
              <a href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer" className="rsvp-act rsvp-wa" aria-label={`WhatsApp ${c.name}`}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_ICON} /></svg>
              </a>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* Zetron Tech watermark, every host. */
const ZT_WA =
  'https://wa.me/918075988090?text=' +
  encodeURIComponent("Hi Zetron Tech! I saw this digital wedding invitation and I'd like to know more about your wedding cards.")
export function Credit() {
  return (
    <div className="zt-credit">
      <a href={ZT_WA} target="_blank" rel="noreferrer" aria-label="Crafted by Zetron Tech, chat on WhatsApp">
        <span>Crafted by</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_ICON} /></svg>
        <span>Zetron Tech</span>
      </a>
    </div>
  )
}
