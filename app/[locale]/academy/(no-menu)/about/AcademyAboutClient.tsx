'use client'

import { Suspense, lazy, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'

import BackToTopButton from '@/components/BackToTopButton'

import FullScreenFallback from '@/components/FullScreenFallback'

import { AcademyAboutIDs } from '@academy/consts/about'
import { ProtezIDs } from '@/consts'

const AboutUs = lazy(() => import('@/sections/academy-about/AboutUs'))
const History = lazy(() => import('@/sections/academy-about/History'))
const WeTrain = lazy(() => import('@/sections/academy-about/WeTrain'))

import style from './style.module.scss'

export default function AcademyAboutClient() {
  const [refMission1, inViewMission1] = useInView({ triggerOnce: false })
  const [refFooter, inViewFooter] = useInView({ triggerOnce: false })

  useEffect(() => {
    refFooter(document.getElementById(ProtezIDs.Footer))
  }, [refFooter])

  const showBlackBackToTopButton = !inViewMission1 && !inViewFooter

  return (
    <main className={style.main}>
      <Suspense fallback={<FullScreenFallback />}>
        <History id={AcademyAboutIDs.History} />
      </Suspense>

      <Suspense fallback={<FullScreenFallback />}>
        <AboutUs ref={refMission1} id={AcademyAboutIDs.AboutUs} />
      </Suspense>

      <Suspense fallback={<FullScreenFallback />}>
        <WeTrain />
      </Suspense>

      <div className={style.backToTopWrapper}>
        <BackToTopButton
          href={AcademyAboutIDs.AboutUs}
          color="blue"
          black={showBlackBackToTopButton}
        />
      </div>
    </main>
  )
}
