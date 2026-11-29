'use client'

import { useState, useEffect } from 'react'

export function useClock() {
  const [time, setTime] = useState('')
  const [day, setDay] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      setDay(days[now.getDay()])
      setTime(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return { time, day }
}
