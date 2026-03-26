import { Link, useLocation } from 'react-router-dom'
import styles from './Nav.module.css'

export default function Nav() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/ch\/([^/]+)/)
  const chapterId = match ? match[1] : null
  const mapLink = chapterId ? `/?scrollTo=${chapterId}` : '/'
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>G</div>
          <span className={styles.logoName}>GrammarPath</span>
        </Link>
        <div className={styles.divider} />
        <div className={styles.links}>
          <Link to={mapLink} className={`${styles.link} ${pathname === '/' ? styles.active : ''}`}>文法地圖</Link>
        </div>
        <span className={styles.standalone}>獨立預覽版</span>
      </div>
    </nav>
  )
}
