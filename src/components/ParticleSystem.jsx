import { useEffect, useRef } from 'react'

export default function ParticleSystem() {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId

    // Redimensionner le canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    // Particule classe
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.5 + 0.2
        this.color = Math.random() > 0.7 ? '#f59e0b' : '#4f46e5' // Gold ou Brand
        this.magnetism = 0
        this.originalSpeedX = this.speedX
        this.originalSpeedY = this.speedY
      }

      update() {
        // Effet magnétique avec la souris
        const dx = mouseRef.current.x - this.x
        const dy = mouseRef.current.y - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 150) {
          this.magnetism = (150 - distance) / 150
          this.speedX += (dx * 0.0001) * this.magnetism
          this.speedY += (dy * 0.0001) * this.magnetism
        } else {
          // Retour à la vitesse normale
          this.speedX += (this.originalSpeedX - this.speedX) * 0.01
          this.speedY += (this.originalSpeedY - this.speedY) * 0.01
          this.magnetism *= 0.95
        }

        this.x += this.speedX
        this.y += this.speedY

        // Rebond sur les bords
        if (this.x < 0 || this.x > canvas.width) {
          this.speedX *= -1
          this.originalSpeedX *= -1
        }
        if (this.y < 0 || this.y > canvas.height) {
          this.speedY *= -1
          this.originalSpeedY *= -1
        }

        // Pulsation de l'opacité
        this.opacity += Math.sin(Date.now() * 0.001 + this.x * 0.01) * 0.01
        this.opacity = Math.max(0.1, Math.min(0.7, this.opacity))
      }

      draw() {
        ctx.save()
        ctx.globalAlpha = this.opacity + this.magnetism * 0.3
        
        // Effet de glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3)
        gradient.addColorStop(0, this.color)
        gradient.addColorStop(1, 'transparent')
        
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size + this.magnetism * 2, 0, Math.PI * 2)
        ctx.fill()
        
        // Point central plus lumineux
        ctx.globalAlpha = this.opacity + this.magnetism * 0.5
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2)
        ctx.fill()
        
        ctx.restore()
      }
    }

    // Connexions entre particules
    const drawConnections = () => {
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x
          const dy = particlesRef.current[i].y - particlesRef.current[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            ctx.save()
            ctx.globalAlpha = (120 - distance) / 120 * 0.1
            ctx.strokeStyle = '#4f46e5'
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[j].y)
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
    }

    // Initialiser les particules
    const initParticles = () => {
      particlesRef.current = []
      const particleCount = Math.min(80, Math.floor(canvas.width * canvas.height / 15000))
      
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(new Particle())
      }
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Dessiner les connexions
      drawConnections()
      
      // Mettre à jour et dessiner les particules
      particlesRef.current.forEach(particle => {
        particle.update()
        particle.draw()
      })

      animationId = requestAnimationFrame(animate)
    }

    // Event listeners
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    const handleResize = () => {
      resizeCanvas()
      initParticles()
    }

    // Setup
    resizeCanvas()
    initParticles()
    animate()
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}

