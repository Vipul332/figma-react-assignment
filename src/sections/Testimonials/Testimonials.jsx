import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx'
import Testimonial from '../../components/Testimonial/Testimonial.jsx'
import Avatar from '../../components/Avatar/Avatar.jsx'
import { testimonialAvatars } from '../../utils/avatars.js'
import styles from './Testimonials.module.css'

const Testimonials = () => {
  return (
    <section id="faqs" className={styles.testimonials} aria-label="Customer testimonials">
      <div className={['container', styles.container].join(' ')}>
        <ul className={styles.avatarField} aria-hidden="true">
          {testimonialAvatars.map((avatar, index) => (
            <li key={avatar.src} className={styles[`spot${index + 1}`]}>
              <Avatar src={avatar.src} alt="" size={index % 2 === 0 ? 'md' : 'sm'} />
            </li>
          ))}
        </ul>

        <div className={styles.center}>
          <SectionHeading
            align="center"
            titleParts={[
              { text: 'What ', highlight: 'pill-green' },
              { text: 'our customer says ' },
              { text: 'About Us', highlight: 'underline' },
            ]}
          />
          <Testimonial
            quote="Elementum delivered the site within the timeline as they requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable."
          />
        </div>
      </div>
    </section>
  )
}

export default Testimonials
