import { useEffect } from 'react'

/**
 * Prevents the page from scrolling behind an open overlay (e.g. the mobile
 * navigation drawer) while `isLocked` is true, and restores scrolling when
 * it becomes false or the component unmounts.
 *
 * @param {boolean} isLocked
 */
export default function useBodyScrollLock(isLocked) {
  useEffect(() => {
    document.body.style.overflow = isLocked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isLocked])
}
