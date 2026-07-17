import styles from './SectionHeading.module.css'

/**
 * Renders the recurring "display headline" pattern seen throughout the
 * design: a serif/rounded display heading with one or two words wrapped in
 * a soft pill highlight or a hand-drawn underline, plus an optional
 * supporting paragraph.
 *
 * `titleParts` is an array of segments so callers can mark exactly which
 * words get which treatment, e.g.:
 * [
 *   { text: 'Tomorrow ', highlight: 'underline' },
 *   { text: 'should be better than ' },
 *   { text: 'today', highlight: 'pill-green' },
 * ]
 */
const SectionHeading = ({
  eyebrow,
  titleParts = [],
  description,
  align = 'left',
  as: Tag = 'h2',
  className = '',
}) => {
  return (
    <div className={[styles.wrapper, styles[align], className].filter(Boolean).join(' ')}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <Tag className={styles.title}>
        {titleParts.map((part, index) => {
          if (!part.highlight) {
            return <span key={index}>{part.text}</span>
          }
          if (part.highlight === 'underline') {
            return (
              <span key={index} className="mark-underline">
                {part.text}
              </span>
            )
          }
          if (part.highlight === 'pill-green') {
            return (
              <span key={index} className="pill-highlight pill-highlight--green">
                {part.text}
              </span>
            )
          }
          if (part.highlight === 'pill-pink') {
            return (
              <span key={index} className="pill-highlight pill-highlight--pink">
                {part.text}
              </span>
            )
          }
          return <span key={index}>{part.text}</span>
        })}
      </Tag>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  )
}

export default SectionHeading
