import { useEffect, useState } from 'react'
import { contact } from '../../data/contact'
import './ScrollArrow.css'

/**
 * One floating arrow on the right edge: appears after scrolling and returns to the top.
 * It steps aside at the end of the footer, which has its own "Back to top" link.
 */
export function ScrollArrow() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const footerEnd = document.querySelector('.cs-footer__bottom')
    const onScroll = () => {
      const atFooterEnd = footerEnd !== null && footerEnd.getBoundingClientRect().top < window.innerHeight
      setVisible(window.scrollY > Math.min(200, window.innerHeight * 0.4) && !atFooterEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The WhatsApp button owns the corner when a number is set; the arrow sits above it.
  const className = ['cs-scroll-arrow', visible && 'is-visible', contact.whatsappNumber && 'cs-scroll-arrow--raised']
    .filter(Boolean)
    .join(' ')

  return (
    <button type="button" className={className} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
