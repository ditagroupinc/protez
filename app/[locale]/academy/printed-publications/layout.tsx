import { ReactNode } from 'react'

import Header from '@/sections/_shared/Header'
import Footer from '@/sections/_shared/Footer'

export default function PrintedPublicationsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header variant="academyGeneral" ancorLinks={false} arrowUp={false} />
      {children}
      <Footer layout="protezPage" accent="blue" />
    </>
  )
}
