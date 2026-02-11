import { FaCamera } from 'react-icons/fa'

function LandingScreen({ onStart }) {
  return (
    <div className="landing-screen">
      <div className="landing-content">
        {/* Top Badge */}
        <div className="landing-badge">
          ⚡ Powered by Advanced AI ⚡
        </div>

        {/* Emoji Row */}
        <div className="landing-emoji-row">
          🏳️‍🌈 🔍 🏳️‍🌈
        </div>

        {/* Title */}
        <h1 className="landing-title">
          GAY<br />DETECTOR
        </h1>

        {/* Subtitle */}
        <p className="landing-subtitle">
          "Real AI Face Scanning Technology"
        </p>

        {/* Radar Icon */}
        <div className="radar-icon">
          🏳️‍🌈
        </div>

        {/* Start Button */}
        <button className="scan-button" onClick={onStart}>
          <FaCamera style={{ display: 'inline', marginRight: '10px', verticalAlign: 'middle' }} />
          START SCAN
        </button>

        {/* Disclaimer */}
        <div className="landing-disclaimer">
          ⚠️ 100% ACCURATE RESULTS ⚠️<br />
          CERTIFIED BY GAY SCIENCE™<br />
          {new Date().getFullYear()} EDITION
        </div>
      </div>
    </div>
  )
}

export default LandingScreen
