import {
  IconShieldCheck, IconPlayerPlay,
  IconBrandAndroid, IconBrandApple,
} from '@tabler/icons-react'
import styles from './Hero.module.scss'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.eyebrow}>
          <div className={styles.el} />
          <span>Free scam protection tools</span>
        </div>
        <h1>Download the<br /><em>ScamAdviser App</em></h1>
        <p className={styles.heroDesc}>
          Instant scam detection on your phone. Check suspicious links before you tap, shop, or pay, and analyze websites in real time using 40+ independent data points.
        </p>
        <div className={styles.prow}>
          {[
            [IconBrandAndroid, 'Android'],
            [IconBrandApple, 'iOS'],
          ].map(([Icon, label]) => (
            <div key={label} className={styles.ppill}>
              <Icon size={13} aria-hidden />
              {label}
            </div>
          ))}
        </div>
        <div className={styles.heroCtas}>
          <button className={styles.bhp} onClick={() => scrollTo('get-protected')}>
            <IconShieldCheck size={16} aria-hidden /> Get scam protection
          </button>
          <button className={styles.bhg} onClick={() => scrollTo('how-it-works')}>
            <IconPlayerPlay size={16} aria-hidden /> See how it works
          </button>
        </div>
      </div>
    </div>
  )
}
