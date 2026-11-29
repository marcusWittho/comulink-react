import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo}>
        Comu<span>link</span>
      </a>
    </header>
  )
}

export default Header;
