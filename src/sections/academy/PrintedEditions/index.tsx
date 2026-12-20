'use client'

import { forwardRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { track } from '@vercel/analytics'

import AcademySection from '@/components/AcademySection'
import Button from '@/components/AcademyButton'
import ProtezImage from '@/components/ProtezImage'
import SectionTitle from '@/components/SectionTitle'
import { TextAppearanceWrapper } from '@/components/TextAppearanceWrapper'
import { AcademyIDs } from '@academy/consts'
import { PRACTICAL_GUIDE_PDF_URL, PRACTICAL_GUIDE_PRINT_PDF_URL } from '@academy/consts/links'
import { pushDataLayerEvent } from '@/lib/gtm'
import { playfairDisplayItalic } from '../../../../app/fonts'

import { icons } from './icons'
import style from './style.module.scss'

const EDITION_ID = 'practical-guide'

type DownloadFormat = 'screen' | 'print'

type PrintedEditionsProps = { revealOnScroll?: boolean }

const PrintedEditions = forwardRef<HTMLDivElement, PrintedEditionsProps>(function (
  { revealOnScroll = true },
  ref
) {
  const t = useTranslations('academy.printedEditions')
  const locale = useLocale()

  const handleDownloadClick = (format: DownloadFormat) => () => {
    pushDataLayerEvent({
      event: 'printed_edition_download',
      edition_id: EDITION_ID,
      format,
      locale,
    })
    track('Printed edition download', { edition_id: EDITION_ID, format })
  }

  return (
    <AcademySection ref={ref} id={AcademyIDs.PrintedEditions} className={style.section}>
      <TextAppearanceWrapper className={style.titleWrapper} isDisabled={!revealOnScroll}>
        <SectionTitle className={`${style.title} ${locale === 'uk' ? style.ukrainianTitle : ''}`}>
          <span
            className={`${style.titleLine} ${style.titleAccent} ${playfairDisplayItalic.className}`}
          >
            {t('title.accent')}
          </span>{' '}
          <span className={style.titleLine}>{t('title.plain')}</span>
        </SectionTitle>
      </TextAppearanceWrapper>

      <div className={style.card}>
        <div className={style.cover}>
          <ProtezImage
            src="academyPage/printedEditions/practical-guide.webp"
            alt={t('guide.imageAlt')}
            width={1199}
            height={1312}
            sizes="(max-width: 600px) 320px, 480px"
            className={style.coverImage}
          />
        </div>

        <TextAppearanceWrapper className={style.content} isDisabled={!revealOnScroll}>
          <h3 className={style.guideTitle}>{t('guide.title')}</h3>
          <p className={style.guideFormat}>{t('guide.format')}</p>
          <div className={style.downloadButtons}>
            <Button
              as="link"
              external
              href={PRACTICAL_GUIDE_PDF_URL}
              variant="primary-blue"
              size="big"
              className={style.downloadButton}
              onClick={handleDownloadClick('screen')}
            >
              {icons.download(style.downloadIcon)}
              {t('guide.cta')}
            </Button>
            <Button
              as="link"
              external
              href={PRACTICAL_GUIDE_PRINT_PDF_URL}
              variant="secondary-white"
              size="big"
              className={`${style.downloadButton} ${style.printButton}`}
              onClick={handleDownloadClick('print')}
            >
              {icons.download(style.downloadIcon)}
              {t('guide.printCta')}
            </Button>
          </div>
        </TextAppearanceWrapper>
      </div>
    </AcademySection>
  )
})

if (process.env.NODE_ENV !== 'production') {
  PrintedEditions.displayName = 'PrintedEditions'
}

export default PrintedEditions
