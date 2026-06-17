import {
  IconShieldCheck, IconPlayerPlay,
  IconBrandAndroid, IconBrandApple, IconBrandChrome, IconBrowser,
} from '@tabler/icons-react'
import styles from './Hero.module.scss'

function PhoneMockup() {
  return (
    <div className={styles.phoneWrap}>
      <div className={styles.phoneBody} />
      <div className={styles.phoneNotchBar} />
      <div className={styles.phoneNotch} />
      <div className={styles.phoneScreen}>
        <div className={styles.psTop}>
          <span className={styles.psLogo}>ScamAdviser</span>
          <div className={styles.psUrl} />
        </div>
        <div className={styles.psSearch}>
          <div className={styles.psSearchIcon} />
          <span className={styles.psSearchText}>scamadviser.com</span>
        </div>
        <div className={styles.psScoreArea}>
          <div className={styles.psScoreBox}>
            <div className={styles.psScoreLabel}>Trust Score</div>
            <div className={styles.psScoreNum}>14</div>
            <div className={styles.psScoreSub}>Low trust · Proceed with caution</div>
            <div className={styles.psBadge}>
              <div className={styles.psBadgeDot} />
              <span className={styles.psBadgeText}>Suspicious site detected</span>
            </div>
          </div>
        </div>
        <div className={styles.psLines}>
          <div className={styles.psLine} style={{ width: '85%' }} />
          <div className={styles.psLine} style={{ width: '65%' }} />
          <div className={styles.psLine} style={{ width: '75%' }} />
        </div>
      </div>
    </div>
  )
}

function DesktopMockup() {
  return (
    <div style={{ position: 'relative', paddingBottom: '15px' }}>
      <div className={styles.desktopWrap}>
        <div className={styles.deskBody} />
        <div className={styles.deskBar}>
          <div className={styles.deskDot} style={{ background: '#ff6058' }} />
          <div className={styles.deskDot} style={{ background: '#ffbc2e' }} />
          <div className={styles.deskDot} style={{ background: '#29c941' }} />
          <div className={styles.deskUrl} />
        </div>
        <div className={styles.deskScreen}>
          <div className={styles.dsNav}>
            <span className={styles.dsNavLogo}>ScamAdviser</span>
            <div className={styles.dsNavLinks}>
              <div className={styles.dsNavLink} />
              <div className={styles.dsNavLink} />
              <div className={styles.dsNavLink} />
            </div>
          </div>
          <div className={styles.dsHeroArea}>
            <div className={styles.dsHeroText}>
              <div className={styles.dsHLine1} />
              <div className={styles.dsHLine2} />
            </div>
          </div>
          <div className={styles.dsSearchBox}>
            <div className={styles.dsSearchI} />
            <span className={styles.dsSearchT}>Check a website...</span>
            <div className={styles.dsSearchBtn}>Check</div>
          </div>
          <div className={styles.dsCards}>
            {[['85%'], ['60%'], ['80%']].map(([w], i) => (
              <div key={i} className={styles.dsCard}>
                <div className={styles.dsCardBar} />
                <div className={styles.dsCardLine} />
                <div className={styles.dsCardLine} style={{ width: w }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.deskStand} />
      <div className={styles.deskBase} />
    </div>
  )
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={styles.hero}>
      <div className={styles.heroLeft}>
        <div className={styles.eyebrow}>
          <div className={styles.el} />
          <span>Free scam protection tools</span>
        </div>
        <h1>Download ScamAdviser App<br />and <em>Browser Extension</em></h1>
        <p className={styles.heroDesc}>
          Instant scam detection on your phone and browser. Check suspicious links before you tap, shop, or pay, and analyze websites in real time using 40+ independent data points.
        </p>
        <div className={styles.prow}>
          {[
            [IconBrandAndroid, 'Android'],
            [IconBrandApple, 'iOS'],
            [IconBrandChrome, 'Chrome'],
            [IconBrowser, 'Edge'],
            [IconBrowser, 'Safari'],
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

      <div className={styles.heroRight}>
        <PhoneMockup />
        <DesktopMockup />
      </div>
    </div>
  )
}
