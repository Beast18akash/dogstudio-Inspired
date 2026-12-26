import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const INTERACTIVE_SELECTOR = [
  '#section-2 .titles .title',
  'nav .nav-elem',
  '.cta-pill',
  '.site-footer__links a',
  '.menu-overlay__link',
  '.menu-overlay__close',
  '.project-drawer__close',
].join(', ')

const CURSOR_MEDIA_QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)'

const getCursorLabel = (target) => {
  if (!(target instanceof Element)) {
    return null
  }
  const match = target.closest(INTERACTIVE_SELECTOR)
  if (!match) {
    return null
  }
  if (match instanceof HTMLElement && match.dataset.cursor) {
    return match.dataset.cursor
  }
  return match.matches('#section-2 .titles .title') ? 'View' : 'Explore'
}

const CustomCursor = () => {
  const [isEnabled, setIsEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(CURSOR_MEDIA_QUERY).matches
  )
  const [isVisible, setIsVisible] = useState(false)
  const [label, setLabel] = useState('')
  const cursorRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia(CURSOR_MEDIA_QUERY)
    const handleChange = (event) => setIsEnabled(event.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!isEnabled || !cursorRef.current) {
      return
    }

    const cursorEl = cursorRef.current
    const moveX = gsap.quickTo(cursorEl, 'x', { duration: 0.22, ease: 'power3.out' })
    const moveY = gsap.quickTo(cursorEl, 'y', { duration: 0.22, ease: 'power3.out' })
    let visible = false

    const handlePointerMove = (event) => {
      if (!visible) {
        visible = true
        gsap.set(cursorEl, { x: event.clientX, y: event.clientY })
        setIsVisible(true)
      } else {
        moveX(event.clientX)
        moveY(event.clientY)
      }

      const nextLabel = getCursorLabel(event.target) || ''
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel))
    }

    const handleMouseLeave = () => {
      visible = false
      setIsVisible(false)
      setLabel('')
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      gsap.killTweensOf(cursorEl)
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isEnabled])

  if (!isEnabled) {
    return null
  }

  const isActive = Boolean(label)

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor${isVisible ? ' custom-cursor--visible' : ''}${isActive ? ' custom-cursor--active' : ''}`}
      aria-hidden="true"
    >
      <div className="custom-cursor__inner">
        {label ? <span className="custom-cursor__label">{label}</span> : null}
      </div>
    </div>
  )
}

export default CustomCursor
