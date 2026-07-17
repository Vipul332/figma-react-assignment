import styles from './Footer.module.css'

const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Studio', href: '#studio' },
      { label: 'Service', href: '#services' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    heading: 'Terms & Policies',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Explore', href: '#' },
      { label: 'Accesibility', href: '#' },
    ],
  },
  {
    heading: 'Follow Us',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Youtube', href: '#' },
      { label: 'Twitter', href: '#' },
    ],
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={['container', styles.grid].join(' ')}>
        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h3 className={styles.heading}>{column.heading}</h3>
            <ul className={styles.linkList}>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className={styles.heading}>Contact</h3>
          <address className={styles.address}>
            1498w Fluton ste, STE
            <br />
            2D Chicago, IL 63867.
            <br />
            <br />
            <a href="tel:+1234567890">(123) 456 78 9000</a>
            <br />
            <a href="mailto:info@elementum.com">info@elementum.com</a>
          </address>
        </div>
      </div>

      <div className={['container', styles.bottomBar].join(' ')}>
        <p>&copy;{year} Elementum. All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer
