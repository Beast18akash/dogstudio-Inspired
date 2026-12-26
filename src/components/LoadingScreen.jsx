import { useProgress } from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'

const getStageLabel = (value) => {
  if (value >= 100) {
    return 'Ready'
  }
  if (value >= 85) {
    return 'Compiling shaders'
  }
  if (value >= 40) {
    return 'Preparing textures & matcaps'
  }
  return 'Loading 3D assets'
}

const LoadingScreen = () => {
  const { active, progress } = useProgress()
  const [displayProgress, setDisplayProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  const targetRef = useRef(0)
  const currentRef = useRef(0)

  const isTargetComplete = progress >= 100 || (!active && progress > 0)
  const targetValue = isTargetComplete ? 100 : progress

  useEffect(() => {
    targetRef.current = Math.max(targetRef.current, targetValue)
  }, [targetValue])

  useEffect(() => {
    if (!isVisible || isExiting) {
      return
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const target = targetRef.current
      const current = currentRef.current

      if (current < target) {
        const smoothing = 1 - Math.exp(-dt * 6.5)
        const minStep = target >= 100 ? 0.9 : 0.35
        const next = Math.min(target, current + Math.max(minStep, (target - current) * smoothing))
        const snapped = target >= 100 && target - next < 0.35 ? 100 : next
        currentRef.current = snapped
        setDisplayProgress((prev) => {
          const rounded = Math.round(snapped)
          return prev === rounded ? prev : rounded
        })
      }

      if (currentRef.current < 100) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [isVisible, isExiting])

  // Fallback if rAF is throttled after loading completes
  useEffect(() => {
    if (!isTargetComplete || !isVisible || isExiting) {
      return
    }

    const fallbackId = window.setTimeout(() => {
      currentRef.current = 100
      setDisplayProgress(100)
    }, 2200)

    return () => window.clearTimeout(fallbackId)
  }, [isTargetComplete, isVisible, isExiting])

  // Pause briefly at 100 / Ready before sliding the curtain away
  useEffect(() => {
    if (displayProgress < 100 || isExiting || !isVisible) {
      return
    }

    const pauseId = window.setTimeout(() => {
      setIsExiting(true)
    }, 250)

    return () => window.clearTimeout(pauseId)
  }, [displayProgress, isExiting, isVisible])

  // Safety timeout to guarantee unmount after the exit transition
  useEffect(() => {
    if (!isExiting || !isVisible) {
      return
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const exitFallbackId = window.setTimeout(
      () => {
        setIsVisible(false)
      },
      prefersReducedMotion ? 350 : 1000
    )

    return () => window.clearTimeout(exitFallbackId)
  }, [isExiting, isVisible])

  if (!isVisible) {
    return null
  }

  const formattedCount = String(displayProgress).padStart(2, '0')
  const stageLabel = getStageLabel(displayProgress)
  const arcRadius = 74
  const arcCircumference = 2 * Math.PI * arcRadius
  const arcOffset = arcCircumference * (1 - displayProgress / 100)

  return (
    <div
      className={`loading-screen${isExiting ? ' loading-screen--exit' : ''}`}
      onTransitionEnd={(event) => {
        if (event.target !== event.currentTarget) {
          return
        }
        if (event.propertyName === 'transform' || event.propertyName === 'opacity') {
          setIsVisible(false)
        }
      }}
      role="status"
      aria-live="polite"
      aria-label={`Loading experience: ${displayProgress}%`}
    >
      <div className="loading-screen__content">
        <div className="loading-screen__top">
          <span className="loading-screen__eyebrow">Experience Loading</span>
        </div>

        <div className="loading-screen__center" aria-hidden="true">
          <div className="loading-screen__orbital">
            <svg viewBox="0 0 220 220" className="loading-screen__svg">
              <circle
                className="loading-screen__ring loading-screen__ring--outer"
                cx="110"
                cy="110"
                r="102"
              />
              <ellipse
                className="loading-screen__ring loading-screen__ring--orbit"
                cx="110"
                cy="110"
                rx="88"
                ry="30"
              />
              <circle
                className="loading-screen__ring loading-screen__ring--track"
                cx="110"
                cy="110"
                r={arcRadius}
              />
              <circle
                className="loading-screen__arc"
                cx="110"
                cy="110"
                r={arcRadius}
                strokeDasharray={arcCircumference}
                strokeDashoffset={arcOffset}
              />
              <circle className="loading-screen__dot" cx="110" cy="110" r="2.2" />
            </svg>
          </div>
          <p className="loading-screen__title">Dogstudio Inspired</p>
          <p className="loading-screen__subtitle">Interactive 3D Scroll Experience</p>
        </div>

        <div className="loading-screen__bottom">
          <div className="loading-screen__meta">
            <span className="loading-screen__stage">{stageLabel}</span>
          </div>
          <div className="loading-screen__counter-row">
            <span className="loading-screen__count">{formattedCount}</span>
            <span className="loading-screen__unit">%</span>
          </div>
          <div className="loading-screen__track" aria-hidden="true">
            <div
              className="loading-screen__bar"
              style={{ width: `${displayProgress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen
