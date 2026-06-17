import { IconShieldCheck, IconPuzzle } from '@tabler/icons-react'
import styles from './FooterCTA.module.scss'

export default function FooterCTA() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={styles.fcta}>
      <div>
        <h3>Start browsing safely today</h3>
        <p>Free for everyone. No sign-up. Works on mobile and all major browsers.</p>
      </div>
      <div className={styles.fbtns}>
        <button className={styles.bfp} onClick={() => scrollTo('get-protected')}>
          <IconShieldCheck size={16} aria-hidden /> Get scam protection
        </button>
        <button className={styles.bfg} onClick={() => scrollTo('get-protected')}>
          <IconPuzzle size={16} aria-hidden /> Add to browser
        </button>
      </div>
    </div>
  )
}
