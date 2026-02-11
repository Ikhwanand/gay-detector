import { useState } from 'react'
import LandingScreen from './components/LandingScreen'
import ScanningScreen from './components/ScanningScreen'
import ResultScreen from './components/ResultScreen'

function App() {
  const [screen, setScreen] = useState('landing')
  const [capturedImage, setCapturedImage] = useState(null)

  const handleStartScan = () => {
    setScreen('scanning')
  }

  const handleScanComplete = (imageData) => {
    setCapturedImage(imageData)
    setScreen('result')
  }

  const handleReset = () => {
    setCapturedImage(null)
    setScreen('landing')
  }

  return (
    <>
      {screen === 'landing' && <LandingScreen onStart={handleStartScan} />}
      {screen === 'scanning' && <ScanningScreen onComplete={handleScanComplete} />}
      {screen === 'result' && <ResultScreen image={capturedImage} onReset={handleReset} />}
    </>
  )
}

export default App
