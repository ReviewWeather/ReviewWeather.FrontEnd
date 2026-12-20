import { CloudSun, FolderGit2 } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router'
import styles from './AppShell.module.css'

const NAV_ITEMS = [{ to: '/repositories', label: 'Repositories', icon: FolderGit2 }]

/** The frame around every page: top bar, navigation and the page content (<Outlet />). */
export function AppShell() {
  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <Link to="/" className={styles.brand}>
            <span className={styles.logo} aria-hidden="true">
              <CloudSun size={20} />
            </span>
            ReviewWeather
          </Link>

          <nav aria-label="Main">
            <ul className={styles.nav}>
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                    }
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Code review weather for your team · measures the process, not the people
      </footer>
    </div>
  )
}
