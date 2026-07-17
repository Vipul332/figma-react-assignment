import Avatar from '../../components/Avatar/Avatar.jsx'
import { SquiggleDuo, PurpleBlob } from '../../components/Decorations/Decorations.jsx'
import { heroAvatars } from '../../utils/avatars.js'
import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <SquiggleDuo className={styles.squiggle} />
      <PurpleBlob className={styles.blob} />

      <div className={['container', styles.inner].join(' ')}>
        <h1 id="hero-heading" className={styles.heading}>
          The <span className="mark-underline">thinkers</span> and doers were{' '}
          <span className="pill-highlight pill-highlight--pink">changing</span> the{' '}
          <span className="pill-highlight pill-highlight--green">status</span> Quo with
        </h1>

        <p className={styles.subtext}>
          We are a team of strategists, designers, communicators and researchers. Together, we
          believe that progress only happens when you refuse to play things safe.
        </p>

        <ul className={styles.avatarRow} aria-label="Members of the Elementum team">
          {heroAvatars.map((avatar, index) => (
            <li key={avatar.src} className={styles[`avatarSlot${index + 1}`]}>
              <Avatar src={avatar.src} alt={avatar.alt} size={index % 3 === 0 ? 'lg' : 'md'} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
