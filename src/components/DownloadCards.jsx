import { IconDeviceMobile, IconBrandAndroid, IconBrandApple } from '@tabler/icons-react'
import styles from './DownloadCards.module.scss'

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
          <a href="https://play.google.com/store/apps/details?id=com.tech.scamadviser" className={styles.bdp}>
            <IconBrandAndroid size={16} aria-hidden /> Android — Google Play
          </a>
          <a href="https://apps.apple.com/us/app/scamadviser-scam-checker/id6480509109" className={styles.bdo}>
            <IconBrandApple size={16} aria-hidden /> iOS — App Store
          </a>
        </div>
      </div>
    </div>
  )
}
