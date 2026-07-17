import styles from './Testimonial.module.css'

/**
 * Centered quote card used in the "What our customers say" section.
 */
const Testimonial = ({ quote, author }) => {
  return (
    <figure className={styles.card}>
      <span className={styles.quoteMark} aria-hidden="true">
        &ldquo;
      </span>
      <blockquote className={styles.quote}>
        <p>{quote}</p>
      </blockquote>
      <span className={styles.quoteMarkEnd} aria-hidden="true">
        &rdquo;
      </span>
      {author && <figcaption className={styles.author}>{author}</figcaption>}
    </figure>
  )
}

export default Testimonial
