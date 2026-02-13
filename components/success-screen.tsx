'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

interface SuccessScreenProps {
  answer: string | null
}

export default function SuccessScreen({ answer }: SuccessScreenProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; duration: number }>>([])

  useEffect(() => {
    if (answer === 'yes') {
      // Generate confetti pieces
      const confettiPieces = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 2 + Math.random() * 1,
      }))
      setConfetti(confettiPieces)
    }
  }, [answer])

  const isYes = answer === 'yes'

  return (
    <div className="relative w-full max-w-lg">
      {/* Confetti animation */}
      {confetti.map((conf) => (
        <div
          key={conf.id}
          className="fixed pointer-events-none"
          style={{
            left: `${conf.x}%`,
            top: `${conf.y}%`,
            animation: `confetti-fall ${conf.duration}s linear`,
          }}
        >
          {['🎉', '💕', '🌹', '💖', '✨', '💝'][Math.floor(Math.random() * 6)]}
        </div>
      ))}

      <style>{`
        @keyframes confetti-fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          75% { transform: scale(0.9); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(244, 63, 94, 0.5); }
          50% { box-shadow: 0 0 40px rgba(244, 63, 94, 0.8); }
        }
        .bounce-animation {
          animation: bounce 0.6s ease-in-out;
        }
        .glow-animation {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Success card */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center backdrop-blur-sm border border-rose-100 glow-animation">
        {isYes ? (
          <>
            {/* Yes response */}
            <div className="bounce-animation">
              <div className="text-6xl mb-6">💕</div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 bg-clip-text text-transparent mb-6">
                You said Yes!
              </h1>

              {/* Celebration emojis */}
              <div className="flex justify-center gap-3 mb-8 text-4xl flex-wrap">
                <span className="animate-bounce" style={{ animationDelay: '0s' }}>
                  💘
                </span>
                <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>
                  🎊
                </span>
                <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>
                  ✨
                </span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>
                  💖
                </span>
                <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>
                  🌹
                </span>
              </div>

              <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 mb-8 border border-rose-200">
                <p className="text-lg font-semibold text-rose-600">
                  Your response has been recorded
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* No response */}
            <div className="mb-6">
              <div className="text-5xl mb-6">💔</div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-6">
                Maybe next time
              </h1>

              <div className="bg-rose-50 rounded-xl p-6 mb-8 border border-rose-200">
                <p className="text-lg font-semibold text-gray-700">
                  Your response has been recorded
                </p>
              </div>
            </div>
          </>
        )}

        {/* Action button */}
        <Button
          onClick={() => window.location.reload()}
          className={`${
            isYes
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600'
              : 'bg-gray-500 hover:bg-gray-600'
          } text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105`}
        >
          {isYes ? 'Start Again' : 'Try Again'}
        </Button>
      </div>
    </div>
  )
}
