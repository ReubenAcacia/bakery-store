import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductMenu from './components/ProductMenu'
import OrderInfo from './components/OrderInfo'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <ProductMenu />
        <OrderInfo />
        <Testimonials />
        <ContactForm />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default App
