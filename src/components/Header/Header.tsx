import ThemeToggle from '../ThemeToggle/ThemeToggle';
import styles from './header.module.css';
import Image from 'next/image';

const Header: React.FC = () => {

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div>
          <h1 className={styles.title}>DREWID</h1>
          <p className={styles.subtitle}>Dont REmember Write It Down!</p>
        </div>
        <Image className={styles.qr}
          src='/logotype.png'
          alt='logo'
          width={65}
          height={65} />
        <div className={styles.theme}>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
export default Header
