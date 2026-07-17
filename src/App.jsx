import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Hero from './sections/Hero/Hero.jsx'
import Story from './sections/Story/Story.jsx'
import Offer from './sections/Offer/Offer.jsx'
import Testimonials from './sections/Testimonials/Testimonials.jsx'
import Newsletter from './sections/Newsletter/Newsletter.jsx'

function App() {
  return (
    <>
      <a href="#main-content" className="visually-hidden">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Story />
        <Offer />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
