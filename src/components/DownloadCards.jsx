import { IconDeviceMobile } from '@tabler/icons-react'
import styles from './DownloadCards.module.scss'

function GooglePlayBadge() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="48" viewBox="0 0 160 48" aria-label="Get it on Google Play">
      <rect width="160" height="48" rx="8" fill="#000"/>
      <text x="50" y="17" fill="#fff" fontFamily="sans-serif" fontSize="9" letterSpacing="0.5">GET IT ON</text>
      <text x="50" y="35" fill="#fff" fontFamily="sans-serif" fontSize="17" fontWeight="bold">Google Play</text>
      {/* Play triangle icon */}
      <polygon points="18,13 18,35 36,24" fill="#fff" opacity="0.9"/>
    </svg>
  )
}

function AppStoreBadge() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="48" viewBox="0 0 160 48" aria-label="Download on the App Store">
      <rect width="160" height="48" rx="8" fill="#000"/>
      <text x="50" y="17" fill="#fff" fontFamily="sans-serif" fontSize="9" letterSpacing="0.5">Download on the</text>
      <text x="50" y="35" fill="#fff" fontFamily="sans-serif" fontSize="17" fontWeight="bold">App Store</text>
      {/* Apple icon */}
      <path d="M28 13.5c1.1-1.3 1.8-3.1 1.6-4.9-1.6.1-3.5 1.1-4.6 2.4-1 1.1-1.9 2.9-1.6 4.6 1.7.1 3.5-.9 4.6-2.1zM29.5 16.3c-2.5-.1-4.7 1.4-5.9 1.4-1.2 0-3.1-1.3-5.1-1.3-2.6 0-5 1.5-6.4 3.9-2.7 4.7-.7 11.6 1.9 15.4 1.3 1.9 2.8 3.9 4.8 3.8 1.9-.1 2.6-1.2 4.9-1.2s3 1.2 5 1.2c2.1 0 3.4-1.9 4.7-3.8.9-1.3 1.6-2.8 2-4.3-5.2-2-4.4-9.5.8-11.8-.9-2-3-3.3-6.7-3.3z" fill="#fff"/>
    </svg>
  )
}

export default function DownloadCards() {
  return (
    <div className={styles.csec} id="get-protected">
      <div className={`${styles.cc} ${styles.feat} ${styles.solo}`}>
        <span className={styles.ccbadge}>Most popular</span>
        <div className={styles.cchd}>
          <div className={styles.ccicon}><IconDeviceMobile size={24} aria-hidden /></div>
          <div>
            <h2>Get the App</h2>
            <p>Android &amp; iOS · Beta · Free</p>
          </div>
        </div>
        <div className={styles.cdv} />
        <ul className={styles.cfl}>
          <li>Use the ScamAdviser app as a suspicious link checker</li>
          <li>Share any link from any app for an instant result</li>
          <li>Popup alerts before visiting suspicious sites</li>
          <li>Requires Android 10 or iOS 14</li>
        </ul>
        <div className={styles.cdlsRow}>
          <a href="https://play.google.com/store/apps/details?id=com.tech.scamadviser" className={styles.storeBadge}>
            <GooglePlayBadge />
          </a>
          <a href="https://apps.apple.com/us/app/scamadviser-scam-checker/id6480509109" className={styles.storeBadge}>
            <AppStoreBadge />
          </a>
        </div>
      </div>
    </div>
  )
}
