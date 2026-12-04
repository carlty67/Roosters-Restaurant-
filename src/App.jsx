import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Accolades from './components/Accolades.jsx'
import Story from './components/Story.jsx'
import Signatures from './components/Signatures.jsx'
import NewMeals from './components/NewMeals.jsx'
import Menu from './components/MenuPages.jsx'
import Booking from './components/Booking.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Accolades />
        <Story />
        <Signatures />
        <NewMeals />
        <Menu />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
