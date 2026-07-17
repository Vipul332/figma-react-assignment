import { useEffect, useState } from 'react'

/**
 * Returns `true` once the page has been scrolled past `threshold` pixels.
 * Used to toggle a subtle shadow on the sticky navbar once content starts
 * scrolling underneath it.
 *
 * @param {number} threshold - scrollY value (px) after which the hook flips to true
 * @returns {boolean}
 */
export default function useScrolled(threshold = 8) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return isScrolled
}
