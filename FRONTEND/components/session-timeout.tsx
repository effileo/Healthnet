'use client'

import { useEffect, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  timeoutMinutes: number
  warningMinutes: number
  onTimeout: () => void
}

export function SessionTimeout({
  children,
  timeoutMinutes,
  warningMinutes,
  onTimeout
}: Props) {

  useEffect(() => {
    let timeoutId: NodeJS.Timeout
    let warningId: NodeJS.Timeout

    const resetTimers = () => {
      clearTimeout(timeoutId)
      clearTimeout(warningId)

      // Set warning timer
      warningId = setTimeout(() => {
        showWarningModal()
      }, (timeoutMinutes - warningMinutes) * 60 * 1000)

      // Set logout timer
      timeoutId = setTimeout(() => {
        handleTimeout()
      }, timeoutMinutes * 60 * 1000)
    }

    const showWarningModal = () => {
      // Implement warning modal
      console.log('Session will expire in', warningMinutes, 'minutes')
    }

    const handleTimeout = () => {
      onTimeout()
    }

    // Track user activity
    const activities = ['mousedown', 'keydown', 'touchstart', 'scroll']
    const handleActivity = () => {
      resetTimers()
    }

    activities.forEach(event => {
      window.addEventListener(event, handleActivity)
    })

    // Initial setup
    resetTimers()

    return () => {
      clearTimeout(timeoutId)
      clearTimeout(warningId)
      activities.forEach(event => {
        window.removeEventListener(event, handleActivity)
      })
    }
  }, [timeoutMinutes, warningMinutes, onTimeout])

  return <>{children}</>
}