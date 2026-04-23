import styles from "./Header.module.css" ;


function Header() {
  return (
    <header className={styles.header}>
      <span>Senai</span>
      <nav>
        <a href="#">Contato</a>
        <a href="#">Sobre</a>
      </nav>

    </header>


  )
}
export default Header;