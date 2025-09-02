import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import NosBiens from './pages/NosBiens.jsx'
import APropos from './pages/APropos.jsx'
import Contact from './pages/Contact.jsx'
import PropertyDetail from './pages/PropertyDetail.jsx'
import ParticleSystem from './components/ParticleSystem.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'

export default function App() {
  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen />
      
      {/* Système de particules interactives */}
      <ParticleSystem />
      
      {/* Curseur personnalisé - DÉSACTIVÉ */}
      {/* <CustomCursor /> */}
      
      {/* Application principale */}
      <div className="min-h-screen flex flex-col magnetic-scroll relative z-10">
        {/* Effets de lumière */}
        <div className="light-ray" style={{ top: '20%', animationDelay: '0s' }}></div>
        <div className="light-ray" style={{ top: '60%', animationDelay: '1s' }}></div>
        <div className="light-ray" style={{ top: '80%', animationDelay: '2s' }}></div>
        
        <Navbar />
        
        <main className="flex-1 relative">
                          <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/nos-biens" element={<NosBiens />} />
                  <Route path="/propriete/:id" element={<PropertyDetail />} />
                  <Route path="/a-propos" element={<APropos />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
        </main>
        
        <Footer />
      </div>
    </>
  )
}
