import SplitSection from '../../components/SplitSection/SplitSection.jsx'
import { FlowLine, CoralParallelogram, CoralTriangle } from '../../components/Decorations/Decorations.jsx'
import meetingImage from '../../assets/images/meeting.jpg'
import lunchImage from '../../assets/images/lunch.jpg'
import styles from './Story.module.css'

const Story = () => {
  return (
    <section id="studio" className={styles.story} aria-label="Our studio">
      <div className={['container', styles.block].join(' ')}>
        <SplitSection
          image={<img src={meetingImage} alt="Two Elementum strategists reviewing plans together in a meeting room" />}
          decoration={<CoralParallelogram className={styles.parallelogram} />}
          titleParts={[
            { text: 'Tomorrow ', highlight: 'underline' },
            { text: 'should be better than ' },
            { text: 'today', highlight: 'pill-green' },
          ]}
          description="We are a team of strategists, designers communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe."
          className={styles.first}
        />
        <FlowLine className={styles.flowLineOne} />
      </div>

      <div className={['container', styles.block].join(' ')}>
        <FlowLine className={styles.flowLineTwo} flip />
        <SplitSection
          imagePosition="left"
          image={<img src={lunchImage} alt="Two colleagues sketching ideas over lunch at a wooden table" />}
          decoration={<CoralTriangle className={styles.triangle} />}
          titleParts={[{ text: 'See ', highlight: 'pill-green' }, { text: 'how we can help you ' }, { text: 'progress', highlight: 'underline' }]}
          description="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design digital, comms and social research."
        />
      </div>
    </section>
  )
}

export default Story
