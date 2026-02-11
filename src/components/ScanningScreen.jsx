import { useEffect, useRef, useState, useCallback } from 'react'

const SCAN_MESSAGES = [
  { at: 0, text: "Initializing Gay-dar™..." },
  { at: 10, text: "Calibrating rainbow sensors..." },
  { at: 20, text: "Analyzing facial structure..." },
  { at: 30, text: "Detecting rainbow energy..." },
  { at: 45, text: "Measuring sass levels..." },
  { at: 55, text: "Checking fashion sense..." },
  { at: 65, text: "Scanning Spotify playlists..." },
  { at: 75, text: "Analyzing brunch preferences..." },
  { at: 85, text: "⚠️ GAY SIGNAL DETECTED!" },
  { at: 93, text: "🚨 CONFIRMED! RESULTS READY! 🚨" },
]

const SCAN_DURATION = 5000 // 5 seconds total scan

function ScanningScreen({ onComplete }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [message, setMessage] = useState(SCAN_MESSAGES[0].text)
  const [cameraReady, setCameraReady] = useState(false)
  const [cameraDenied, setCameraDenied] = useState(false)
  const scanStartedRef = useRef(false)

  // Start camera
  useEffect(() => {
    let cancelled = false

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 640 } }
        })
        if (cancelled) {
          stream.getTracks().forEach(t => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play()
        }
        setCameraReady(true)
      } catch {
        if (!cancelled) {
          setCameraDenied(true)
          // Even if camera denied, still show result after delay
          setTimeout(() => {
            onComplete(null)
          }, 3000)
        }
      }
    }

    startCamera()

    return () => {
      cancelled = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
    }
  }, [onComplete])

  // Capture frame from video
  const captureFrame = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null
    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth || 480
    canvas.height = video.videoHeight || 640
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/png')
  }, [])

  // Run scan animation
  useEffect(() => {
    if (!cameraReady || scanStartedRef.current) return
    scanStartedRef.current = true

    const startTime = Date.now()

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const pct = Math.min(100, (elapsed / SCAN_DURATION) * 100)

      setProgress(pct)

      // Update message based on progress
      const currentMsg = [...SCAN_MESSAGES].reverse().find(m => pct >= m.at)
      if (currentMsg) setMessage(currentMsg.text)

      // Scan complete
      if (pct >= 100) {
        clearInterval(interval)
        const imageData = captureFrame()

        // Stop camera
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(t => t.stop())
        }

        // Small delay for dramatic effect
        setTimeout(() => {
          onComplete(imageData)
        }, 400)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [cameraReady, captureFrame, onComplete])

  return (
    <div className="scanning-screen">
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* Header */}
      <div className="scanning-header">
        🔍 SCANNING IN PROGRESS 🔍
      </div>

      {/* Camera Feed */}
      <div className="camera-container">
        {cameraDenied ? (
          <div className="camera-denied">
            <div className="camera-denied-emoji">📵</div>
            <div>CAMERA DENIED</div>
            <div>NO WORRIES...</div>
            <div>WE ALREADY KNOW 🏳️‍🌈</div>
          </div>
        ) : (
          <>
            <video ref={videoRef} className="camera-video" muted playsInline />
            <div className="scan-line" />
            <div className="scan-corners" />
            <div className="scan-corners-bottom" />
            {cameraReady && (
              <div className="camera-overlay-text">
                ● REC {progress >= 85 ? '⚠️ ALERT' : ''}
              </div>
            )}
          </>
        )}
      </div>

      {/* Progress */}
      <div className="progress-section">
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="progress-percentage">
          {Math.floor(progress)}%
        </div>
      </div>

      {/* Scan Message */}
      <div className="scan-message">
        {message}
      </div>
    </div>
  )
}

export default ScanningScreen
