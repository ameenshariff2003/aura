import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

// Returns a ref — attach it to any element you want to reveal on scroll
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    margin: options.margin || '-80px',
    amount: options.amount || 0.1,
  })
  return { ref, isInView }
}
