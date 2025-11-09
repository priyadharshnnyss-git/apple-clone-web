import { useState } from 'react'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Button from "./components/Button"
import ImageSlider from "./components/ImageSlider"
import Footer from "./components/Footer"
import './index.css'

function App() {
  

  return (
    <div>

      <Navbar />
      <Hero />

      <Button />
      <ImageSlider />
      <Footer />

    </div>
  )
}

export default App
