import styles from './CheckLinks.module.scss'

export default function CheckLinks() {
  return (
    <div className={styles.sec} id="check-links">
      <p className={styles.sl}>Stay protected</p>
      <p className={styles.st}>Check suspicious links before you click</p>
      <p className={styles.ss}>Scam links reach people through everyday channels — here's what to watch for.</p>
      <div className={styles.clinkBox}>
        <p>Scam links often arrive through text messages, emails, search ads, social media posts, and marketplace chats. Some lead to phishing pages that steal logins or card details. Others lead to fake online stores, investment fraud pages, or identity theft forms.</p>
        <p>ScamAdviser helps you check the website behind the link before you continue. You can also <a href="https://www.scamadviser.com/home">check any website</a> manually on ScamAdviser.com when you want a second opinion.</p>
      </div>
    </div>
  )
}
