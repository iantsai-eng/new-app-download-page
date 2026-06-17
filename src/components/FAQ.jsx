import { useState } from 'react'
import { IconChevronDown } from '@tabler/icons-react'
import styles from './FAQ.module.scss'

const faqs = [
  { q: 'Is the ScamAdviser app free?', a: 'Yes, the ScamAdviser app is free to install and use.' },
  { q: 'Can ScamAdviser check phishing links?', a: 'ScamAdviser can help you review phishing-style links by checking the website behind the link before you interact with it.' },
  { q: 'Can I use ScamAdviser as a website scam checker?', a: 'Yes, you can use ScamAdviser to check websites manually or use the app for faster checks while you browse on mobile.' },
  { q: 'Which Android and iOS versions does the app support?', a: 'The ScamAdviser app requires Android 10 or later, or iOS 14 or later.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <div className={styles.sec} id="faq">
      <p className={styles.sl}>FAQ</p>
      <p className={styles.st}>Frequently asked questions</p>
      <p className={styles.ss}>Quick answers about the ScamAdviser app.</p>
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
