import { motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { EASE } from '../../lib/motion'
import { Toast } from '../Toast'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileMenu } from './MobileMenu'

export function Layout() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const { closeMenu } = useUI()

  useEffect(() => {
    closeMenu()
  }, [pathname, closeMenu])

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only z-[100] bg-espresso px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <motion.main
        id="main"
        key={pathname}
        tabIndex={-1}
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
      <Footer />
      <MobileMenu />
      <Toast />
    </div>
  )
}
