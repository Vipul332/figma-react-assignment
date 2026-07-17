import SectionHeading from '../SectionHeading/SectionHeading.jsx'
import { ArrowRight } from '../Decorations/Decorations.jsx'
import styles from './SplitSection.module.css'

/**
 * A reusable image + copy block. Supports flipping the image to either
 * side of the text (`imagePosition`) so it can be reused for both
 * alternating story blocks in the design.
 */
const SplitSection = ({
  eyebrow,
  titleParts,
  description,
  linkLabel = 'Read more',
  linkHref = '#',
  image,
  imagePosition = 'left',
  decoration,
  className = '',
}) => {
  return (
    <div
      className={[styles.split, imagePosition === 'right' ? styles.imageRight : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.imageColumn}>
        {decoration}
        {image}
      </div>
      <div className={styles.textColumn}>
        <SectionHeading eyebrow={eyebrow} titleParts={titleParts} description={description} />
        <a className={styles.link} href={linkHref}>
          {linkLabel}
          <ArrowRight className={styles.linkArrow} />
        </a>
      </div>
    </div>
  )
}

export default SplitSection
