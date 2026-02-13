'use client'

import { useState } from 'react'
import ValentineQuestion from '@/components/valentine-question'
import SuccessScreen from '@/components/success-screen'

export default function Page() {
  const [answered, setAnswered] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-rose-50 flex items-center justify-center p-4 overflow-hidden">
      {!answered ? (
        <ValentineQuestion onAnswer={(ans) => {
          setAnswer(ans)
          setAnswered(true)
        }} />
      ) : (
        <SuccessScreen answer={answer} />
      )}
    </main>
  )
}
