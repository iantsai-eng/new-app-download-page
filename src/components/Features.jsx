import { IconShieldCheck, IconPhone, IconEye } from '@tabler/icons-react'
import styles from './Features.module.scss'

function FeatureCard({ Icon, title, desc }) {
  return (
    <div className={styles.fc}>
      <div className={styles.fci}><Icon size={18} aria-hidden /></div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  )
}

export default function Features() {
  return (
    <div className={styles.sec} id="app-features">
      <p className={styles.sl}>Mobile app</p>
      <p className={styles.st}>ScamAdviser App — features</p>
      <p className={styles.ss}>Available for Android 10+ and iOS 14+</p>
      <div className={styles.fgrid}>
        <FeatureCard
          Icon={IconShieldCheck}
          title="Check Before You Click."
          desc="Paste any URL and get an instant Trust Score — powered by the world's largest scam database. Results in 5 seconds."
        />
        <FeatureCard
          Icon={IconPhone}
          title="Know Who's Calling."
          desc="We identify scam callers, auto-block fraud, and label your call history — all in one place."
        />
        <FeatureCard
          Icon={IconEye}
          title="Browse Without Fear."
          desc="We monitor every site you visit in real time — dangerous links and phishing pages blocked before you even land."
        />
      </div>
    </div>
  )
}
