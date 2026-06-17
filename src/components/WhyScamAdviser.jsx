import { IconLock } from '@tabler/icons-react'
import styles from './WhyScamAdviser.module.scss'

export default function WhyScamAdviser() {
  return (
    <div className={styles.sec} id="why-scamadviser">
      <p className={styles.sl}>About</p>
      <p className={styles.st}>Why ScamAdviser?</p>
      <p className={styles.ss}>A trusted global watchdog against online fraud.</p>
      <div className={styles.whyGrid}>
        <div className={styles.whyProse}>
          <p>ScamAdviser.com is a global watchdog against scams with a vast database of millions of websites and thousands of new entries added daily. Our tools are designed to protect you without getting in your way.</p>
          <p>Our algorithm reviews more than 40 website data points and compares them with known scam patterns, public website signals, and ScamAdviser's database of millions of websites. If a page looks suspicious, the app or extension can warn you before you share details, pay, or continue.</p>
          <p>You stay in control. ScamAdviser gives you the warning, then you decide what to do next.</p>
          <p>You can also <a href="https://www.scamadviser.com/report-a-scam">report a scam</a>, read our guide on <a href="https://www.scamadviser.com/articles/how-to-recognise-a-scam">how to recognize a scam website</a>, or learn <a href="https://www.scamadviser.com/how-to-get-your-money-back-from-a-scam">how to get your money back from a scam</a> if you already paid.</p>
          <div className={styles.pnote}>
            <IconLock size={13} aria-hidden /> We never store your personal data or record your page visits.
          </div>
        </div>
        <div className={styles.whySide}>
          <div className={styles.abox}>
            <strong>40+ data points per website</strong>
            <p>Our algorithm compares each site against known scam patterns, public signals, and our database of millions of websites — so you get a reliable result fast.</p>
          </div>
          <div className={styles.cbox}>
            <strong>You stay in control</strong>
            <p>ScamAdviser gives you the warning. You decide what to do next. No personal data is collected, no browsing history is stored.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
