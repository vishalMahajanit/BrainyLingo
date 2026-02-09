import { Link, NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label="BrainyLingo home">
          <span className={styles.logoMark} />
          <span className={styles.brandText}>BrainyLingo</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Home
          </NavLink>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Leaderboard
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Daily Quiz
          </a>
          <a href="#" onClick={(e) => e.preventDefault()} className={styles.genre}>
            Genre <span className={styles.chev}>▾</span>
          </a>
        </nav>

        <button className={`btn ${styles.signOut}`} type="button">
          Sign Out
        </button>
      </div>
    </header>
  )
}

