import Image from 'next/image'
import styles from './card.module.css'
import Link from 'next/link'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  card: {
    id: number,
    image: string,
    title: string,
    description: string,
    time: string,
    square: string,
  }
}

export default function Card({ card }: CardProps) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.cardImage} 
        src={card.image} 
        alt={card.title} 
        width={350} 
        height={276}
      />
      <div className={styles.cardWrapper}>
        <div className={styles.cardText}>
          <h3 className={styles.cardTitle}>{card.title}</h3>
          <p className={styles.cardDescr}>{card.description}</p>
        </div>
        <div className={styles.cardControls}>
          <div className={styles.control}>
            <Image src='/images/check.svg' alt='Check' width={21} height={21} />
            <p className={styles.cardTime}>{card.time}</p>
          </div>
          <div className={styles.control}>
            <Image src='/images/check.svg' alt='Check' width={21} height={21} />
            <p className={styles.cardSquare}>{card.square}</p>
          </div>
          <Link href='#request' className={styles.cardButton}>Оставить заявку</Link>
        </div>
      </div>
    </article>
  )
}