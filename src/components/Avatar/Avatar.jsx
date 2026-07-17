import styles from './Avatar.module.css'

/**
 * Circular profile photo used in the hero collage and testimonial rail.
 *
 * @param {object} props
 * @param {string} props.src
 * @param {string} props.alt
 * @param {'sm'|'md'|'lg'|'xl'} [props.size]
 * @param {string} [props.className]
 * @param {object} [props.style] - allows callers to position avatars absolutely
 */
const Avatar = ({ src, alt, size = 'md', className = '', style }) => {
  return (
    <span className={[styles.avatar, styles[size], className].filter(Boolean).join(' ')} style={style}>
      <img src={src} alt={alt} loading="lazy" />
    </span>
  )
}

export default Avatar
