import { useState } from 'react'
import { IconChevronDown } from '@tabler/icons-react'
import styles from './FAQ.module.scss'

const faqs = [
  { q: 'Is the ScamAdviser app free?', a: 'Yes, the ScamAdviser app is free to install and use.' },
  { q: 'Does ScamAdviser have a browser extension?', a: 'Yes, ScamAdviser has browser extensions for Chrome, Edge, and Safari.' },
  { q: 'Can ScamAdviser check phishing links?', a: 'ScamAdviser can help you review phishing-style links by checking the website behind the link before you interact with it.' },
  { q: 'What is the difference between the app and browser extension?', a: 'The app works best for mobile links, while the browser extension works best for website warnings during desktop browsing.' },
  { q: 'Can I use ScamAdviser as a website scam checker?', a: 'Yes, you can use ScamAdviser to check websites manually or use the app and extension for faster checks while you browse.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <div className={styles.sec} id="faq">
      <p className={styles.sl}>FAQ</p>
      <p className={styles.st}>Frequently asked questions</p>
      <p className={styles.ss}>Quick answers about the ScamAdviser app and browser extension.</p>
      <div className={styles.faqBox}>
        {faqs.map(({ q, a }, i) => (
          <div key={i} className={`${styles.faqItem} ${open === i ? styles.open : ''}`}>
            <div className={styles.faqQ} onClick={() => setOpen(open === i ? null : i)}>
              {q}
              <IconChevronDown size={16} aria-hidden className={styles.chevron} />
            </div>
            <div className={styles.faqA}>{a}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
