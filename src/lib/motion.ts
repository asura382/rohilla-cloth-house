import type { Transition } from 'motion/react'

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const EASE_IO: [number, number, number, number] = [0.83, 0, 0.17, 1]

export const editorialReveal: Transition = {
  duration: 0.9,
  ease: EASE,
}

export const drawerTransition: Transition = {
  duration: 0.45,
  ease: EASE_IO,
}
