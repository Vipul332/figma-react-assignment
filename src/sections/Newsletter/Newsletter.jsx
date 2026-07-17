import { useId, useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import { PurpleBlob, CurveArrowDuo } from '../../components/Decorations/Decorations.jsx'
import styles from './Newsletter.module.css'

const Newsletter = () => {
  const inputId = useId()
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | success | error

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <section id="contact" className={styles.newsletter} aria-label="Subscribe to our newsletter">
      <PurpleBlob className={styles.blob} />
      <CurveArrowDuo className={styles.arrows} />

      <div className={['container', styles.container].join(' ')}>
        <h2 className={styles.heading}>Subscribe to our newsletter</h2>
        <p className={styles.subtext}>To make your stay special and even more memorable</p>

        {!isFormVisible && (
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => setIsFormVisible(true)}
          >
            Subscribe Now
          </Button>
        )}

        {isFormVisible && (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor={inputId} className="visually-hidden">
              Email address
            </label>
            <input
              id={inputId}
              className={styles.input}
              type="email"
              name="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status !== 'idle') setStatus('idle')
              }}
              autoComplete="email"
              autoFocus
              required
            />
            <Button type="submit" variant="primary" size="lg">
              Subscribe Now
            </Button>
          </form>
        )}

        <p role="status" className={styles.feedback} aria-live="polite">
          {status === 'success' && "Thanks — you're on the list."}
          {status === 'error' && 'Please enter a valid email address.'}
        </p>
      </div>
    </section>
  )
}

export default Newsletter
