import styles from './footer.module.css'

const Footer: React.FC = () => {

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>created by <a className={styles.link} href="https://github.com/">Szabo Nadia</a>
        </p>
      </div>
    </footer>
  )
}
export default Footer
