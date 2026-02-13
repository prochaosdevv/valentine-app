'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface ValentineQuestionProps {
  onAnswer: (answer: string) => void
}

export default function ValentineQuestion({ onAnswer }: ValentineQuestionProps) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)
  const [hoverYes, setHoverYes] = useState(false)
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [loading, setLoading] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [noClickCount, setNoClickCount] = useState(0)
  const [currentMessage, setCurrentMessage] = useState('Will you be my Valentine?')

  useEffect(() => {
    // Generate random floating hearts
    const hearts = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }))
    setFloatingHearts(hearts)

    // Check if mobile device
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleNoHover = () => {
    if (isMobile) return // Prevent hover interaction on mobile
    const randomX = Math.random() * 200 - 100
    const randomY = Math.random() * 200 - 100
    setNoButtonPos({ x: randomX, y: randomY })
    setScale(scale * 0.9)
  }

  const handleYesClick = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/submit-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer: 'yes' }),
      })

      if (response.ok) {
        onAnswer('yes')
      }
    } catch (error) {
      console.error('Error submitting answer:', error)
    } finally {
      setLoading(false)
    }
  }

  const messages = [
    'Will you be my Valentine?',
    'Are you sure? 🥺',
    'Really really sure? 💔',
    'Think about it... 💭',
    'You\'re breaking my heart 😢',
    'One more chance? 🤞',
    'Pretty please? 🥺👉👈',
    'Okay, let\'s try this... Yes? 😊',
  ]

  const handleNoClick = async () => {
    const newCount = noClickCount + 1
    setNoClickCount(newCount)

    if (newCount < messages.length) {
      // Show next message in the loop
      setCurrentMessage(messages[newCount])
      
      // On mobile, move button slightly
      if (isMobile) {
        const randomX = Math.random() * 80 - 40
        const randomY = Math.random() * 80 - 40
        setNoButtonPos({ x: randomX, y: randomY })
      }
    } else {
      // After all messages, force yes
      await handleYesClick()
    }
  }

  return (
    <div className="relative w-full max-w-md">
      {/* Floating hearts background */}
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="fixed text-3xl opacity-20 animate-pulse"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            animation: `float ${4 + heart.id}s infinite ease-in-out`,
          }}
        >
          ❤️
        </div>
      ))}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes shake {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.05); }
          75% { transform: scale(0.95); }
        }
        .shake-animation {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>

      {/* Main card */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center backdrop-blur-sm border border-rose-100">
        {/* Question title with animation */}
        <div className={`mb-8 transition-all duration-500 ${hoverYes ? 'shake-animation' : ''}`}>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 bg-clip-text text-transparent mb-2">
            {currentMessage}
          </h1>
          <p className="text-gray-600 text-lg mt-4">
            {noClickCount === 0 ? "Let's make this day special together" : noClickCount < messages.length - 1 ? "I believe in you..." : "Trust me, you want this 😉"}
          </p>
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-4 mb-12">
          <span className="text-4xl">💕</span>
          <span className="text-4xl">💖</span>
          <span className="text-4xl">💝</span>
        </div>

        {/* Buttons container */}
        <div className="flex gap-4 justify-center relative">
          {/* Yes button */}
          <Button
            onClick={handleYesClick}
            disabled={loading}
            onMouseEnter={() => setHoverYes(true)}
            onMouseLeave={() => setHoverYes(false)}
            className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold py-6 px-8 md:px-10 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
          >
            {loading ? 'Submitting...' : 'Yes! 💕'}
          </Button>

          {/* No button - escapes on desktop, loops on mobile */}
          <div
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: 'transform 0.3s ease-out',
            }}
            className={isMobile ? 'relative' : 'absolute left-[calc(50%+100px)]'}
          >
            <Button
              onMouseEnter={handleNoHover}
              onClick={handleNoClick}
              disabled={loading || noClickCount >= messages.length}
              variant="outline"
              className={`border-2 font-bold py-6 px-8 md:px-10 text-lg rounded-xl transition-all ${
                noClickCount >= messages.length
                  ? 'border-gray-200 text-gray-400 opacity-50'
                  : 'border-gray-400 text-gray-600 hover:border-gray-500'
              }`}
            >
              {noClickCount >= messages.length ? 'You\'ve been convinced!' : 'No'}
            </Button>
          </div>
        </div>

        {/* Fun message */}
        <p className="text-gray-500 text-sm mt-12">
          {noClickCount === 0 && isMobile && "Try clicking No... if you dare 😏"}
          {noClickCount === 0 && !isMobile && "Psst... the No button is getting away from you 👀"}
          {noClickCount > 0 && noClickCount < messages.length - 1 && "You're not fooling anyone... 😊"}
          {noClickCount >= messages.length - 1 && "See? I knew you'd say yes! 💕"}
        </p>
      </div>
    </div>
  )
}
