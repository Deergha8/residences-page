import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Hero from './Hero'
import LuxurySection from './LuxurySection'
import OpulentSection from './OpulentSection'
import OpulentCardsSlider from './OpulentCards'
import ExperienceSection from './ExperienceSection'
import ExperienceFeatures from './ExperienceFeature'
import MapSection from './Mapsection'
import TowerSection from './TowerSection'
import Tower8 from './Tower8'
import UnitDetails from './UnitDetails'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <LuxurySection/>
      <OpulentSection/>
      <OpulentCardsSlider/>
      <ExperienceSection/>
      <ExperienceFeatures/>
      <MapSection/>
      <TowerSection/>
      <Tower8/>
      <UnitDetails/>
      <Footer/>
    </>
  )
}

export default App
