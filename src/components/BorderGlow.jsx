import { useRef, useCallback } from 'react'

export default function BorderGlow({
  children,
  glowColor = '56 189 248',
  colors = ['#c084fc', '#f472b6', '#38bdf8'],
  backgroundColor = '#030712',
  borderRadius = 16,
  glowRadius = 80,
  glowIntensity = 0.8,
  edgeSensitivity = 40,
  coneSpread = 30,
  animated = false,
  style = {},
  className = '',
}) {
  const cardRef = useRef(null)
  const glowRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current
    const glow = glowRef.current
    if (!card || !glow) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // distance from each edge
    const distLeft   = x
    const distRight  = rect.width - x
    const distTop    = y
    const distBottom = rect.height - y
    const minDist    = Math.min(distLeft, distRight, distTop, distBottom)

    if (minDist > edgeSensitivity) {
      glow.style.opacity = '0'
      return
    }

    // pick closest edge angle
    let angle = 0
    if (minDist === distTop)    angle = Math.atan2(-1, (x / rect.width - 0.5) * 2) * (180 / Math.PI)
    if (minDist === distBottom) angle = Math.atan2(1,  (x / rect.width - 0.5) * 2) * (180 / Math.PI)
    if (minDist === distLeft)   angle = Math.atan2((y / rect.height - 0.5) * 2, -1) * (180 / Math.PI)
    if (minDist === distRight)  angle = Math.atan2((y / rect.height - 0.5) * 2,  1) * (180 / Math.PI)

    const intensity = (1 - minDist / edgeSensitivity) * glowIntensity
    const colorStops = colors.map((c, i) => `${c} ${(i / (colors.length - 1)) * coneSpread * 2 - coneSpread}deg`).join(', ')

    glow.style.opacity = String(intensity)
    glow.style.background = `conic-gradient(from ${angle}deg at ${x}px ${y}px, transparent ${-coneSpread}deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, transparent ${coneSpread}deg)`
  }, [colors, edgeSensitivity, glowIntensity, coneSpread])

  const handleMouseLeave = useCallback(() => {
    if (glowRef.current) glowRef.current.style.opacity = '0'
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        position: 'relative',
        borderRadius,
        background: backgroundColor,
        ...style,
      }}
    >
      {/* glow layer */}
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius,
          opacity: 0,
          transition: 'opacity 0.15s ease',
          pointerEvents: 'none',
          zIndex: 0,
          filter: `blur(${glowRadius / 4}px)`,
        }}
      />
      {/* border layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius,
          border: '1px solid rgba(255,255,255,0.07)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {/* content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  )
}
