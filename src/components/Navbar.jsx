import styles from './Navbar.module.css'

export default function Navbar({ onLogoClick }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={onLogoClick} aria-label="Return to template gallery">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#2563eb"/>
            <rect x="6" y="8" width="20" height="3" rx="1.5" fill="white"/>
            <rect x="6" y="14" width="14" height="3" rx="1.5" fill="white"/>
            <rect x="6" y="20" width="17" height="3" rx="1.5" fill="white"/>
          </svg>
          <span>Dirt Over Reach</span>
        </button>

        <a href="mailto:contact@dirtoverreach.com" className={styles.contact}>
          Contact Us
        </a>
      </div>
    </nav>
  )
}
