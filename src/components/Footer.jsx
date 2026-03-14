import styles from './Footer.module.css'
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.name}>GrammarPath · GSAT English Hub</div>
      <div className={styles.desc}>大學學測英文自學網站・專為台灣高中生設計</div>
      <div className={styles.copy}>© 2025 GSAT English Hub・專為台灣高中生設計</div>
    </footer>
  )
}
