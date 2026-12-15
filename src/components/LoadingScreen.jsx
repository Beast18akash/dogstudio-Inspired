import { useProgress } from '@react-three/drei'
import { useState } from 'react'

const LoadingScreen = () => {
  const { progress } = useProgress()
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) {
    return null
  }

  const isFadingOut = progress >= 100

  return (
    <div
      className={`loading-screen${isFadingOut ? ' loading-screen--hidden' : ''}`}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === 'opacity') {
          setIsVisible(false)
        }
      }}
      role="status"
      aria-live="polite"
    >
      <span className="loading-screen__text">Loading {Math.round(progress)}%</span>
    </div>
  )
}

export default LoadingScreen
