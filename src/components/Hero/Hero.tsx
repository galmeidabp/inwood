import styles from "./Hero.module.css"

export function Hero() {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <div className={styles.widthContent}>
          <h1>Ofertas exclusivas da coleção de móveis</h1>
          <p>Explore diferentes categorias com as melhores ofertas.</p>
          <button>Comprar</button>
        </div>
      </div>
    </main>
  )
}