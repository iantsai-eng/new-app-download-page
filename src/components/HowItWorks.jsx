import { IconDeviceMobile } from '@tabler/icons-react'
import styles from './HowItWorks.module.scss'

function Step({ n, strong, text }) {
  return (
    <div className={styles.step}>
      <div className={styles.sn}>{n}</div>
      <div className={styles.stx}><strong>{strong}</strong> {text}</div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <div className={styles.sec} id="how-it-works">
      <p className={styles.sl}>How it works</p>
      <p className={styles.st}>See Any Website's Trust Score in Seconds</p>
      <p className={styles.ss}>Three simple steps. No guesswork.</p>
      <div className={styles.sbSolo}>
        <div className={styles.sb}>
          <h4><IconDeviceMobile size={16} aria-hidden /> Using the app</h4>
          <Step n={1} strong="Install:" text="Download ScamAdviser free on iOS or Android." />
          <Step n={2} strong="Paste a link:" text="Copy any URL from your browser, messages, or email — and paste it straight into the app." />
          <Step n={3} strong="Get your result:" text="ScamAdviser returns an instant Trust Score in 5 seconds, so you know exactly how safe a site is before you engage." />
        </div>
      </div>
    </div>
  )
}
