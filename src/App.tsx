import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Management from './pages/Management';
import Gallery from './pages/Gallery';
import Partners from './pages/Partners';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import { scrollToTop, startSmoothScroll } from './lib/smooth';
import { EASE_IN, EASE_OUT } from './lib/motion';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    startSmoothScroll();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTop}>
        <motion.div
          key={location.pathname}
          className="page"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE_OUT } }}
          exit={{ opacity: 0, y: -6, transition: { duration: 0.16, ease: EASE_IN } }}
        >
          <main id="main" tabIndex={-1}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/management" element={<Management />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
