'use client'

import SectionTitle from '@/components/SectionTitle'
import { playfairDisplayItalic } from '../../../../app/fonts'
import style from './style.module.scss'
import React from 'react'

import { useLocale, useTranslations } from 'next-intl'

import Divider from '@/components/Divider'
import ProtezImage from '@/components/ProtezImage'

import { ProtezIDs } from '@/consts'
import Button from '@/components/Button'
import { Body } from '@/components/Typography'
import { Link } from '@/lib/i18n'
import { forwardRef } from 'react'

type FooterProps = { variant: 'foundation' | 'academy' }

const Footer = forwardRef<HTMLDivElement, FooterProps>(function ({ variant }, ref) {
  const locale = useLocale()
  const t = useTranslations('shared.footer')
  const tAcademy = useTranslations('academy.footer')
  const isAcademy = variant === 'academy'

  return (
    <footer ref={ref} id={ProtezIDs.Footer} className={style.footer}>
      <div className={`${style.footerTop} ${style[variant]}`}>
        <div className={style.footerTopContent}>
          <div className={style.left}>
            <SectionTitle
              className={`${style.title} ${locale === 'uk' ? style.ukrainianTitle : ''}`}
            >
              <span
                className={`${style.titleLine} ${style.titleAccent} ${playfairDisplayItalic.className}`}
              >
                {t('title.accent')}
              </span>{' '}
              <span className={style.titleLine}>
                <span className={`${style.titleAccent} ${playfairDisplayItalic.className}`}>
                  {t('title.prefix')}
                </span>{' '}
                {t('title.plain')}
              </span>
            </SectionTitle>

            <div className={style.buttonGroup}>
              <Button as="link" href="/donate" variant="primary-black" size="normal">
                {t('giveHope')}
              </Button>
              <Button as="link" href="/academy" variant="secondary-white" size="normal">
                {t('protezAcademy')}
              </Button>
            </div>
          </div>
          {isAcademy ? (
            <div className={style.right}>
              <Body>{tAcademy('nonprofit')}</Body>
              <Divider className={style.divider} />
              <div>
                <Body className={style.descTitle}>{tAcademy('legalAddressLabel')}</Body>
                <Body className={style.descAddress}>{tAcademy('legalAddress')}</Body>
              </div>
              <Body className={style.descTitle}>
                <a href="tel:+380509843356">{tAcademy('phone')}</a>
              </Body>
              <Body className={style.descTitle}>{tAcademy('email')}</Body>
            </div>
          ) : (
            <div className={style.right}>
              <Body>{t('nonprofitOrganization')}</Body>
              <Divider className={style.divider} />
              <div>
                <Body className={style.descTitle}>{t('sendChecks')}</Body>
                <Body className={style.descAddress}>{t('address')}</Body>
              </div>
              <Body className={style.descTitle}>{t('email')}</Body>
              <a
                aria-label="Protez Foundation"
                href="https://app.candid.org/profile/14058903/protez-foundation-88-2437069/?pkId=5383b219-0323-4c41-a06c-73d362f764a7"
                target="_blank"
                rel="noreferrer"
              >
                <ProtezImage
                  src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/14058903/svg"
                  alt="Candid Platinum Transparency seal"
                  width={138}
                  height={46}
                  external
                  unoptimized
                />
              </a>
            </div>
          )}
        </div>
      </div>
      <div className={style.footerBottom}>
        <span>{t('madeBy')}</span>
        {isAcademy && (
          <Link href="/academy/terms-conditions" className={style.termsLink}>
            {tAcademy('terms')}
          </Link>
        )}
      </div>
    </footer>
  )
})

export default Footer
