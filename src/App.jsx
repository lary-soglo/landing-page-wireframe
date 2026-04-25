import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trust from './components/Trust'
import Strategy from './components/Strategy'
import Stats from './components/Stats'
import Partners from './components/Partners'
import Blog from './components/Blog'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <Hero />
      <Trust />
      <Strategy />
      <Stats />
      <Partners />
      <Blog />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}