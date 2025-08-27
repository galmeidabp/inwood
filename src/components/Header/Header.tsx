import { CircleUserRound, Menu, Search, ShoppingCart } from "lucide-react"
import styles from "./Header.module.css"

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.menuLogo}>
          <Menu className={styles.menu} />

          <img src="./logo.svg" alt="" />
        </div>

        <ul className={styles.menuDesktop}>
          <li>Home</li>
          <li>Produtos</li>
          <li>Categorias</li>
          <li>Sobre</li>
          <li>Contato</li>
        </ul>

        <div className={styles.headerIcons}>
          <Search />
          <ShoppingCart />
          <CircleUserRound />
        </div>
      </div>
    </header>
  )
}