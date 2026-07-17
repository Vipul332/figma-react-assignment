import { ArrowRight } from '../Decorations/Decorations.jsx'
import styles from './OfferRow.module.css'

/**
 * One row in the "What we can offer you!" list. `image` is optional and
 * lets a small photo overlap the title text, matching the collage image
 * used on the "Piloting digital confidence" row in the source design.
 */
const OfferRow = ({ label, title, href = '#', image }) => {
  return (
    <a className={styles.row} href={href}>
      <span className={styles.label}>{label}</span>
      <span className={styles.titleWrap}>
        <span className={styles.title}>{title}</span>
        {image && (
          <span className={styles.imageOverlap} aria-hidden="true">
            <img src={image} alt="" loading="lazy" />
          </span>
        )}
      </span>
      <ArrowRight className={styles.arrow} />
    </a>
  )
}

export default OfferRow
