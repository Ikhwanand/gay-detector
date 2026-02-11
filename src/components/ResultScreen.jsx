import { useEffect, useRef } from 'react'
import { FaRedoAlt } from 'react-icons/fa'
import Confetti from './Confetti'
import gaySound from '../assets/gay-sound.mp3'
import catLaughSound from '../assets/cat-laugh-sound.mp3'

const STATS = [
  { label: 'Gay Level', value: 'MAXIMUM', isMax: true },
  { label: 'Sass Index', value: '9999+', isMax: true },
  { label: 'Rainbow Energy', value: 'OVERFLOWING', isMax: false },
  { label: 'Fashion Sense', value: 'IMMACULATE', isMax: false },
  { label: 'Brunch Rating', value: '★★★★★', isMax: false },
  { label: 'Spotify Taste', value: 'ELITE', isMax: false },
]

function ResultScreen({ image, onReset }) {
  const gaySoundRef = useRef(null)
  const catSoundRef = useRef(null)

  // Play sounds on mount
  useEffect(() => {
    const playAudio = async (audioRef, src, delay = 0) => {
      try {
        const audio = new Audio(src)
        audioRef.current = audio
        audio.volume = 0.7
        if (delay > 0) {
          await new Promise(r => setTimeout(r, delay))
        }
        await audio.play()
      } catch {
        // Autoplay blocked, that's ok
      }
    }

    playAudio(gaySoundRef, gaySound)
    playAudio(catSoundRef, catLaughSound, 500)

    return () => {
      if (gaySoundRef.current) {
        gaySoundRef.current.pause()
        gaySoundRef.current.currentTime = 0
      }
      if (catSoundRef.current) {
        catSoundRef.current.pause()
        catSoundRef.current.currentTime = 0
      }
    }
  }, [])

  return (
    <div className="result-screen">
      <Confetti count={70} />

      <div className="result-content">
        {/* Alert Header */}
        <div className="alert-header">
          🚨 ALERT! ALERT! ALERT! 🚨
        </div>

        {/* Photo with stamp */}
        <div className="result-photo-container">
          {image ? (
            <img src={image} alt="Scanned face" className="result-photo" />
          ) : (
            <div
              className="result-photo"
              style={{
                background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
              }}
            >
              🏳️‍🌈
            </div>
          )}
          <div className="result-stamp">DETECTED</div>
        </div>

        {/* Result Title */}
        <h1 className="result-title">
          🏳️‍🌈 GAY DETECTED 🏳️‍🌈
        </h1>

        {/* Percentage */}
        <div className="result-percentage">
          100.00%
        </div>

        {/* Fun Stats */}
        <div className="result-stats">
          {STATS.map((stat, i) => (
            <div className="stat-row" key={i}>
              <span className="stat-label">{stat.label}</span>
              <span className={`stat-value ${stat.isMax ? 'max' : ''}`}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Scan Again */}
        <button className="scan-again-button" onClick={onReset}>
          <FaRedoAlt style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          SCAN AGAIN
        </button>

        {/* Footer */}
        <div className="result-footer">
          Results certified by Gay Science™<br />
          No refunds. No appeals. 🏳️‍🌈
        </div>
      </div>
    </div>
  )
}

export default ResultScreen
