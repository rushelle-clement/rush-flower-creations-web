import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFab from './components/WhatsAppFab'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'
import Splash from './components/Splash'
import PageTransition from './components/PageTransition'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import WeddingServices from './pages/WeddingServices'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  return null
}

const page = (el) => <PageTransition>{el}</PageTransition>

export default function App() {
  const location = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Splash />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={page(<Home />)} />
          <Route path="/about" element={page(<About />)} />
          <Route path="/services" element={page(<Services />)} />
          <Route path="/packages" element={page(<Packages />)} />
          <Route path="/wedding-services" element={page(<WeddingServices />)} />
          <Route path="/gallery" element={page(<Gallery />)} />
          <Route path="/contact" element={page(<Contact />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
      <BackToTop />
    </>
  )
}
