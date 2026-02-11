const COLORS = [
  '#ff0000', '#ff7700', '#ffff00', '#00ff00',
  '#00ffff', '#0000ff', '#8b00ff', '#ff00ff',
  '#ff69b4', '#ff1493'
]

const SHAPES = ['square', 'rect', 'circle']

function Confetti({ count = 60 }) {
  const pieces = Array.from({ length: count }, (_, i) => {
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)]
    const size = 5 + Math.random() * 12
    return {
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2.5 + Math.random() * 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      width: shape === 'rect' ? size * 0.5 : size,
      height: size,
      rotation: Math.random() * 360,
      borderRadius: shape === 'circle' ? '50%' : shape === 'rect' ? '2px' : '0',
      swayDuration: 1 + Math.random() * 2,
    }
  })

  return (
    <div className="confetti-container">
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s, ${p.swayDuration}s`,
            backgroundColor: p.color,
            width: `${p.width}px`,
            height: `${p.height}px`,
            borderRadius: p.borderRadius,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default Confetti
