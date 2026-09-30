import { useLayoutEffect, type PropsWithChildren } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { useDemoSelector } from './use-demo'

export function PresentationPreferences({ children }: PropsWithChildren) {
  const scale = useDemoSelector(state => state.textScale)
  const reduce = useDemoSelector(state => state.reduceMotion)
  const systemReduce = useReducedMotion()
  useLayoutEffect(() => {
    const root = document.documentElement
    const previousSize = root.style.fontSize
    root.style.fontSize = scale + '%'
    root.dataset.largeText = String(scale >= 150)
    root.dataset.reduceMotion = String(reduce || !!systemReduce)
    return () => {
      root.style.fontSize = previousSize
      delete root.dataset.largeText
      delete root.dataset.reduceMotion
    }
  }, [scale, reduce, systemReduce])
  return <MotionConfig reducedMotion={reduce ? 'always' : 'user'}>{children}</MotionConfig>
}
