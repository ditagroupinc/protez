'use client'

import { useState, type HTMLAttributes, type ReactNode } from 'react'
import { useInView } from 'react-intersection-observer'
import style from './style.module.scss'

const VISIBLE_SHARE = 0.8
const THRESHOLDS = Array.from({ length: 21 }, (_, step) => step / 20)

const isMostlyVisible = ({
  intersectionRatio,
  intersectionRect,
  rootBounds,
}: IntersectionObserverEntry) =>
  intersectionRatio >= VISIBLE_SHARE ||
  (rootBounds !== null && intersectionRect.height >= rootBounds.height * VISIBLE_SHARE)

interface TextAppearanceWrapperProps extends HTMLAttributes<HTMLDivElement> {
  reverse?: boolean
  isDisabled?: boolean
  children?: ReactNode
}

export const TextAppearanceWrapper = ({
  children,
  reverse = false,
  isDisabled = false,
  className,
  ...rest
}: TextAppearanceWrapperProps) => {
  const [appeared, setAppeared] = useState(false)
  const { ref } = useInView({
    threshold: THRESHOLDS,
    skip: isDisabled || appeared,
    onChange: (_, entry) => {
      if (isMostlyVisible(entry)) setAppeared(true)
    },
  })
  const visible = isDisabled || appeared
  const classes = [style.wrapper, reverse && style.reverse, visible && style.visible, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={ref} className={classes} {...rest}>
      {children}
    </div>
  )
}
