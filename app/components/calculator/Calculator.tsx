import Image from 'next/image'
import styles from './calculator.module.css'

export default function Calculator() {
  return (
    <section className={styles.calc} id='calculator'>
      <div className={styles.container}>
        <div className={styles.calcWrapper}>
          <div className={styles.block}>
            <h3 className={styles.calcTitle}>Калькулятор стоимости ремонта</h3>
            <p className={styles.calcSubtitle}>Рассчитайте за 30 СЕКУНД</p>
            <button className={styles.calcButton}>
              <span className={styles.buttonText}>Калькулятор ремонта</span>
              <Image
                src='/images/arrow-white.svg'
                alt='Arrow'
                width={9.4}
                height={9.4}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}