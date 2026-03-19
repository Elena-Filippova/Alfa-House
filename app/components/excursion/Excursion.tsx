'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'
import { A11y } from 'swiper/modules'
import styles from './excursion.module.css'


export default function Excursion() {
  return (
    <section className={styles.excursion}>
      <div className={styles.container}>
        <div className={styles.excursionWrapper}>
          <h2 className={styles.excursionTitle}>
            Покажем <span className={styles.titleGold}>реальное качество.</span>{' '}
            Экскурсия по нашему объекту
          </h2>
          <p className={styles.excursionDescr}>
            Вы сами увидите весь процесс работы и наш подход.{' '}
            <span className={styles.descrGold}>Мы за прозрачность</span>
          </p>
          <Swiper
            className={styles.swiper}
            modules={[ A11y ]}
            spaceBetween={15}
            slidesPerView={5}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}
          >
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex1.webp'
                alt='Проект'
                width={264}
                height={206}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex2.webp'
                alt='Проект'
                width={264}
                height={296}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex3.webp'
                alt='Проект'
                width={264}
                height={206}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex4.webp'
                alt='Проект'
                width={264}
                height={338}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex5.webp'
                alt='Проект'
                width={264}
                height={247}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex6.webp'
                alt='Проект'
                width={264}
                height={289}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex7.webp'
                alt='Проект'
                width={264}
                height={338}
              ></Image>
            </SwiperSlide>
            <SwiperSlide>
              <Image
                className={styles.sliderImage}
                src='/images/excursion/ex8.webp'
                alt='Проект'
                width={264}
                height={247}
              ></Image>
            </SwiperSlide>
          </Swiper>
          <button className={styles.excursionBtn}>
            Записаться на экскурсию
          </button>
        </div>
      </div>
    </section>
  )
}