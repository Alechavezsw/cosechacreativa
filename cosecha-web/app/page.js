import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Diferencias from '@/components/Diferencias'
import Services from '@/components/Services'
import SeccionIA from '@/components/SeccionIA'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Diferencias />
        <Services />
        <SeccionIA />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
