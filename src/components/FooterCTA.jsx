import { IconBrandAndroid, IconBrandApple } from '@tabler/icons-react'
import styles from './FooterCTA.module.scss'

export default function FooterCTA() {
  return (
    <div className={styles.fcta}>
      <div>
        <h3>Start protecting yourself today</h3>
        <p>Free for everyone. No sign-up. Works on Android and iOS.</p>
      </div>
      <div className={styles.fbtns}>
        <a href="https://play.google.com/store/apps/details?id=com.tech.scamadviser" className={styles.bfp}>
          <IconBrandAndroid size={16} aria-hidden /> Android — Google Play
        </a>
        <a href="https://apps.apple.com/us/app/scamadviser-scam-checker/id6480509109" className={styles.bfg}>
          <IconBrandApple size={16} aria-hidden /> iOS — App Store
        </a>
      </div>
    </div>
  )
}
