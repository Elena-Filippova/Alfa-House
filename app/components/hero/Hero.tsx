import Image from 'next/image'
import styles from './hero.module.css'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroWrapperTop}>
          <div className={styles.heroDescrLeft}>
            <div className={styles.heroTitle}>
              <h1 className={styles.title}>
                Ремонт квартир под ключ с гарантией
              </h1>
            </div>
            <div className={styles.heroSubTitle}>
              <p className={styles.subTitle}>
                Вы получаете готовый ремонт
                <span> в срок и без скрытых затрат</span>
              </p>
            </div>
          </div>
          <div className={styles.heroDescrRight}>
            <p className={styles.heroText}>
              Рассчитать стоимость ремонта за 30 СЕКУНД
            </p>
            <Link href='#calculator' className={styles.heroBtn}>
              <span className={styles.btnText}>Калькулятор ремонта</span>
              <Image src='/images/arrow-black.svg' alt='Arrow' width={8.04} height={8.04} />
            </Link>
          </div>
        </div>
        <div className={styles.heroWrapperBottom}>
          <ul className={styles.heroList}>
            <li className={`${styles.heroListItem} ${styles.bg1}`}>
              <h4 className={styles.itemTitle}>
                Без скрытых платежей
              </h4>
              <p className={styles.itemDescr}>
                Мы делаем смету, учитывающую все затраты, и не требуем
                дополнительных платежей
              </p>
            </li>
            <li className={`${styles.heroListItem} ${styles.bg2}`}>
              <h4 className={styles.itemTitle}>
                Гарантия до 3 лет
              </h4>
              <p className={styles.itemDescr}>
                Устраним любые недочеты за нас счет в течение 3 лет
              </p>
            </li>
            <li className={`${styles.heroListItem} ${styles.bg3}`}>
              <h4 className={styles.itemTitle}>
                Точно в срок
              </h4>
              <p className={styles.itemDescr}>
                Делаем ремонт в срок, прописанный в нашем договоре, или раньше
              </p>
            </li>
            <li className={`${styles.heroListItem} ${styles.bg4}`}>
              <h4 className={styles.itemTitle}>
                Контроль качества
              </h4>
              <p className={styles.itemDescr}>
                4 уровня контроля качества на каждом этапе
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}