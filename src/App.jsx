import './style.css'
import Particles from './components/Particles'
import TargetCursor from './components/TargetCursor'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Marquee from './components/Marquee'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      {/* Fixed galaxy background */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        <Particles
          particleColors={['#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Target cursor */}
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />

      {/* Page content above galaxy */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <Home />
        <Marquee />
        <About />
        <Projects />
        <Skills />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
