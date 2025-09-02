import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (!target) return
      
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.tagName === 'A' ||
                           (target.closest && target.closest('button')) ||
                           (target.closest && target.closest('a')) ||
                           target.classList.contains('btn-primary') ||
                           target.classList.contains('btn-secondary') ||
                           target.classList.contains('btn-gold')
      
      setIsHovering(isInteractive)
    }

    const handleMouseOut = (e) => {
      setIsHovering(false)
    }

    document.addEventListener('mousemove', updateMousePosition)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      document.removeEventListener('mousemove', updateMousePosition)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  return (
    <div
      className="custom-cursor"
      style={{
        left: `${mousePosition.x}px`,
        top: `${mousePosition.y}px`,
        transform: `translate(-50%, -50%) scale(${isHovering ? 1.5 : 1})`,
      }}
    />
  )
}
