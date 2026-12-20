import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

import PrintedEditions from '@/sections/academy/PrintedEditions'

import type { Locale } from '@/lib/i18n'
import { buildAlternates } from '@/lib/seo'

import style from './style.module.scss'

export const dynamic = 'force-static'

type Params = { locale: Locale }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await Promise.resolve(params)
  const isUk = locale === 'uk'

  const title = isUk
    ? 'Друковані видання — Protez Academy'
    : 'Printed Publications — Protez Academy'

  const description = isUk
    ? 'Друковані видання Protez Academy: практичний путівник для фахівців служб супроводу у форматі PDF для читання з екрана та для друку.'
    : 'Protez Academy printed publications: a practical guide for support service specialists as a PDF for screen reading and for print.'

  return {
    title,
    description,
    alternates: buildAlternates(locale, '/academy/printed-publications'),
  }
}

export default async function PrintedPublicationsPage({ params }: { params: Params }) {
  const { locale } = await Promise.resolve(params)

  setRequestLocale(locale)

  return (
    <main className={style.main}>
      <PrintedEditions revealOnScroll={false} />
    </main>
  )
}
