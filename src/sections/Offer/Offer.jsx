import SectionHeading from '../../components/SectionHeading/SectionHeading.jsx'
import OfferRow from '../../components/OfferRow/OfferRow.jsx'
import { FlowLine } from '../../components/Decorations/Decorations.jsx'
import collageImage from '../../assets/images/collage.jpg'
import styles from './Offer.module.css'

const OFFERS = [
  {
    label: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
    href: '#services',
  },
  {
    label: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
    href: '#services',
  },
  {
    label: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
    href: '#services',
    image: collageImage,
  },
]

const Offer = () => {
  return (
    <section id="services" className={styles.offer}>
      <div className={['container', styles.container].join(' ')}>
        <FlowLine className={styles.flowLine} />
        <SectionHeading
          titleParts={[
            { text: 'What we ' },
            { text: 'can', highlight: 'pill-green' },
            { text: ' ' },
            { text: 'offer', highlight: 'underline' },
            { text: ' you!' },
          ]}
        />
        <div className={styles.list}>
          {OFFERS.map((offer) => (
            <OfferRow key={offer.title} {...offer} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Offer
