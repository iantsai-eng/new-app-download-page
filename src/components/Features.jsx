import {
  IconShieldCheck, IconShare, IconAlertTriangle,
  IconBrowser, IconAdjustmentsHorizontal, IconInfinity,
} from '@tabler/icons-react'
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

function Section({ id, label, title, subtitle, cards }) {
  return (
    <div className={styles.sec} id={id}>
      <p className={styles.sl}>{label}</p>
      <p className={styles.st}>{title}</p>
      <p className={styles.ss}>{subtitle}</p>
      <div className={styles.fgrid}>
        {cards.map((c) => <FeatureCard key={c.title} {...c} />)}
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <>
      <Section
        id="app-features"
        label="Mobile app"
        title="ScamAdviser App — features"
        subtitle="Available for Android 10+ and iOS 14+"
        cards={[
          { Icon: IconShieldCheck, title: 'Real-time link scanning', desc: "URLs are checked instantly against ScamAdviser's scam database before you open them." },
          { Icon: IconShare, title: 'Works in any app', desc: 'Long-press any link, share it to ScamAdviser, and get a result without leaving your current app.' },
          { Icon: IconAlertTriangle, title: 'Instant popup alerts', desc: 'A warning appears automatically if a site looks suspicious, before you engage.' },
        ]}
      />
      <Section
        id="extension-features"
        label="Browser extension"
        title="ScamAdviser Browser Extension — features"
        subtitle="Use a scam detection browser extension for automatic alerts while you browse on desktop."
        cards={[
          { Icon: IconBrowser, title: 'Wide compatibility', desc: 'Use ScamAdviser while browsing on all major desktop browsers.' },
          { Icon: IconAdjustmentsHorizontal, title: 'Customizable protection', desc: 'Set your preferred level of protection, from standard to strong, in one click.' },
          { Icon: IconInfinity, title: 'Free and unlimited', desc: 'Install the extension on your devices with no subscriptions and no limits.' },
        ]}
      />
    </>
  )
}
