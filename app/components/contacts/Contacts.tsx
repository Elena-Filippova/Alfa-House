import Image from 'next/image'
import Link from 'next/link'
import styles from './contacts.module.css'

export default function Contacts() {
  return (
    <section className={styles.contacts} id='contacts'>
      <div className={styles.container}> 
        <div className={styles.contactsWrapper}>
          <h2 className={styles.contactsTitle}>
            Контакты
          </h2>
          <div className={styles.contactsBlock}>
            <div className={styles.contactsInfo}>
              <ul className={styles.infoList}>
                <li className={styles.infoItem}>
                  <Image
                    src='/images/phone.svg'
                    alt='Phone'
                    width={52}
                    height={52}
                  />
                  <div className={styles.itemDescr}>
                    <p className={styles.itemText}>Наш номер</p>
                    <p className={`${styles.itemText} ${styles.textBold}`}>+7 (965) 599-99-83</p>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <Image
                    src='/images/location.svg'
                    alt='Location'
                    width={52}
                    height={52}
                  />
                  <div className={styles.itemDescr}>
                    <p className={styles.itemText}>Наш адрес</p>
                    <p className={`${styles.itemText} ${styles.textBold}`}>г. Казань</p>
                  </div>
                </li>
                <li className={styles.infoItem}>
                  <Image
                    src='/images/clock.svg'
                    alt='Clock'
                    width={52}
                    height={52}
                  />
                  <div className={styles.itemDescr}>
                    <p className={styles.itemText}>Режим работы</p>
                    <p className={`${styles.itemText} ${styles.textBold}`}>
                      пн-пт: 10.00 - 19.00 <br/>
                      сб-вс: 10.00 - 17.00
                    </p>
                  </div>
                </li>
              </ul>
              <Link href='/' className={styles.infoLogo}>
                <Image
                  src='/images/logoBig.svg'
                  alt='Логотип'
                  width={158}
                  height={133}
                />
              </Link>
            </div>
            <div className={styles.contactsFormBlock}>
              <h4 className={styles.formTitle}>
                Начните с бесплатной консультации 
              </h4>
              <p className={styles.formDescr}>
                Оставьте свой номер телефона и специалист свяжется с вами в течение 5 минут
              </p>
              <form action='#' className={styles.form}>
                <input 
                  type='text'
                  className={styles.inputName}
                  placeholder='Имя'
                />
                <input 
                  type='tel'
                  className={styles.inputTel}
                  placeholder='+7'
                />
                <textarea 
                  name='' 
                  id=''
                  className={styles.formTextarea}
                  placeholder='Сообщение'
                />
              </form>
              <button className={styles.formBtn}>Отправить заявку</button>
              <label className={styles.label} htmlFor='check'>
                <input className={styles.checkbox} type='checkbox' />
                <p className={styles.checkboxText}>
                  Отправляя свои персональные данные, вы даете
                  <Link href='#'> согласие</Link> на их обработку и передачу. Подробнее об обработке данных в 
                  <Link href='/policy-page'> Политике.</Link>
                </p>
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}