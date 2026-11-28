import './App.css'
import Header from './Header'
import Homepage from './Homepage'
import About from './About'
import Footer from './Footer'

function App() {
  const scrollToBooking = () => {
    const bookingSection = document.querySelector('#booking')
    bookingSection?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="app">
      <Header onBookClick={scrollToBooking} />
      <main>
        <Homepage />
        <About />
      </main>
      <Footer />
    </div>
  )
}

export default App
