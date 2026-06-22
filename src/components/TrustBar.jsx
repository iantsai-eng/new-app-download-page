import styles from './TrustBar.module.scss'

const items = [
  'Millions of websites checked',
  '40+ data points per scan',
  'Free & unlimited',
  'No account required',
  'No personal data stored',
]

export default function TrustBar() {
  return (
    <div className={styles.tbar}>
      <div className={styles.tbarInner}>
        {items.map((text) => (
          <div key={text} className={styles.ti}>
            <span className={styles.td} />
            {text}
          </div>
        ))}
      </div>
    </div>
  )
}
