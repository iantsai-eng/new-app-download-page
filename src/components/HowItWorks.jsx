import { IconDeviceMobile, IconPuzzle } from '@tabler/icons-react'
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
      <p className={styles.st}>Check websites in seconds</p>
      <p className={styles.ss}>Use the ScamAdviser app and browser extension in simple steps.</p>
      <div className={styles.srow}>
        <div className={styles.sb}>
          <h4><IconDeviceMobile size={16} aria-hidden /> Using the app</h4>
          <Step n={1} strong="Install:" text="Click the Android or iOS download button above." />
          <Step n={2} strong="Share a link:" text="Long-press any link in an app, message, email, or browser and share it to ScamAdviser." />
          <Step n={3} strong="Get your result:" text="The app shows a Trust Score, which helps you understand how safe or risky a website looks before you continue." />
        </div>
        <div className={styles.sb}>
          <h4><IconPuzzle size={16} aria-hidden /> Using the extension</h4>
          <Step n={1} strong="Install:" text="Choose the browser extension for Chrome, Edge, or Safari." />
          <Step n={2} strong="Configure:" text="Click the extension icon and choose your protection level." />
          <Step n={3} strong="Browse with alerts:" text="ScamAdviser checks websites while you browse and warns you when a site looks risky." />
        </div>
      </div>
    </div>
  )
}
