import React from 'react'
import NavBar from './components/NavBar/NavBar'
import HeroSection from './components/HeroSection/HeroSection'
import FirstPage from './components/FirstPage/FirstPage'
import SecondPage from './components/SecondPage/SecondPage'
import ThirdPage from './components/ThirdPage/ThirdPage'
import FourthPage from './components/FourthPage/FourthPage'
function App() {
  return (
    <div>
      <NavBar/>
      <HeroSection/>
      <FirstPage/>
      <SecondPage/>
      <ThirdPage/>
      <FourthPage/>
    </div>
  )
}
export default App
