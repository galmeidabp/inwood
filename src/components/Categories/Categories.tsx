import styles from "./Categories.module.css"

import { Menu, MoveRight, Search } from "lucide-react";

export function Categories() {
  return (
    <section className={styles.categories}>
      <h2>Explore por Categoria</h2>

      <div className={styles.searchMenu}>
        <form action="">
          <input type="text" placeholder="Search" />
          <button><Search size={20} /></button>
        </form>
        <Menu className={styles.iconMenu} size={36} />
      </div>

      <ul className={styles.categoriesList}>
        <li>Quarto</li>
        <li>Sala de Jantar</li>
        <li>Sala de Estar</li>
        <li>Escritório</li>
        <li>Cozinha</li>
        <li>Banheiro</li>
        <li>Área Externa</li>
      </ul>

      <button className={styles.allCategories}>Todas as categorias <MoveRight /></button>

      <div className={styles.grid}>
        <img src="./categories/bedroom1.jpg" alt="" />
        <img src="./categories/bedroom2.jpg" alt="" />
        <img src="./categories/bedroom3.jpg" alt="" />
        <img src="./categories/bedroom4.jpg" alt="" />
        <img src="./categories/bedroom5.jpg" alt="" />
        <img src="./categories/bedroom6.jpg" alt="" />
      </div>
    </section>
  )
}