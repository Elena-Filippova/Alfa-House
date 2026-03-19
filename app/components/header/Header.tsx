import Link from 'next/link'
import styles from './header.module.css'
import ResponsiveLogo from '../logo/ResponsiveLogo'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <Link href='/'>
            <ResponsiveLogo />
          </Link>
          <nav className={styles.headerNav}>
            <Link href='#services' className={styles.navLink}>
              Услуги
            </Link>
            <Link href='#calculator' className={styles.navLink}>
              Цены
            </Link>
            <Link href='#works' className={styles.navLink}>
              Готовые проекты
            </Link>
            <Link href='#contacts' className={styles.navLink}>
              Контакты
            </Link>
          </nav>
          <div className={styles.headerControls}>
            <Link href='tel:+79655999983' className={styles.headerPhone}>+7 (965) 599-99-83 </Link>
            <Link href='#request' className={styles.headerBtn}>Заказать звонок</Link>
          </div>
        </div>
      </div>
    </header>
  )
}