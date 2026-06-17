import {
  IconChartLine, IconShoppingCart, IconHeart,
  IconBriefcase, IconFish, IconGift,
} from '@tabler/icons-react'
import styles from './ScamTypes.module.scss'

const scams = [
  { Icon: IconChartLine, href: 'https://www.scamadviser.com/articles/investment-scams', title: 'Investment fraud', sub: 'Spot fake investment sites' },
  { Icon: IconShoppingCart, href: 'https://www.scamadviser.com/articles/fake-shopping-websites-how-to-check-a-store', title: 'Fake shopping sites', sub: 'Check online stores safely' },
  { Icon: IconHeart, href: 'https://www.scamadviser.com/articles/romance-and-dating-scams', title: 'Romance scams', sub: 'Recognize dating fraud' },
  { Icon: IconBriefcase, href: 'https://www.scamadviser.com/articles/fake-job-scams', title: 'Job scams', sub: 'Avoid fake job offers' },
  { Icon: IconFish, href: 'https://www.scamadviser.com/articles/how-to-recognize-a-phishing-scam', title: 'Phishing', sub: 'Identify phishing attempts' },
  { Icon: IconGift, href: 'https://www.scamadviser.com/articles/gift-card-scams', title: 'Gift card scams', sub: "Don't get caught out" },
]

export default function ScamTypes() {
  return (
    <div className={styles.sec} id="scam-types">
      <p className={styles.sl}>Scam types</p>
      <p className={styles.st}>Scam types we help you avoid</p>
      <p className={styles.ss}>Learn about the most common online scams — and how to spot them.</p>
      <div className={styles.scamGrid}>
        {scams.map(({ Icon, href, title, sub }) => (
          <a key={title} href={href} className={styles.scard}>
            <div className={styles.scicon}><Icon size={16} aria-hidden /></div>
            <div>
              <div className={styles.sct}>{title}</div>
              <div className={styles.scs}>{sub}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
