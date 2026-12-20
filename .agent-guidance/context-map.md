# Карта контексту

Обери рядок за задачею, прочитай цільові файли та їхніх споживачів. Старі приклади показують зв’язки, а не автоматично встановлюють стиль нових змін. Контракти джерел — у [data-map](data-map.md), перевірки — у [testing](testing.md).

| Задача | Точки входу |
| --- | --- |
| Сторінка, layout, порядок секцій | [Маршрути](../app/[locale]), [секції](../src/sections); Home: [page](<../app/[locale]/(home-with-menu)/page.tsx>) → [root](../src/sections/home/_root/index.tsx); Academy: [page](<../app/[locale]/academy/(with-menu)/page.tsx>) → [root](../src/sections/academy/_root/index.tsx). Перевір layout відповідної route group. |
| Меню, anchors, мовна модалка | [Header/config](../src/sections/_shared/Header/config.ts), потрібне меню в [Header](../src/sections/_shared/Header), [LanguageSelectionModal](../src/components/LanguageSelectionModal/index.tsx). |
| Локалізація, текст, картки | [Routing](../src/lib/i18n.ts), [збирання messages](../i18n.ts), [messages](../messages), цільова секція. |
| CMS OurEvents | [API](../src/lib/api.ts), [парсери](../src/utils/parsers.ts), [getPosts](../src/utils/getPosts.ts), [OurEvents](../src/sections/home/OurEvents). |
| Поточні результати | [Home OurResults](../src/sections/home/OurResults/OurResults.tsx), [Academy OurResults](../src/sections/academy/OurResults/index.tsx), [useStatsRange](../src/hooks/useStatsRange.ts). |
| Фінансовий звіт | [Дані](../src/sections/financialAudit/data.ts), [root](../src/sections/financialAudit/_root/index.tsx), цільова секція в [financialAudit](../src/sections/financialAudit). |
| Спільний UI, стилі, motion | [Components](../src/components), [текстові заголовки Home — SectionTitle](../src/components/SectionTitle) зі спільними класами та локальними overrides секцій, [CSS tokens](../app/globals.css), [SCSS variables](../src/styles/_variables.scss), [mixins](../src/styles/_mixins.scss), [breakpoints](../src/styles/_breakpoints.scss), [fonts](../app/fonts.ts). Використовуй наявні токени й mixins відповідної сторінки; перевір споживачів спільного компонента. |
| Зображення, відео, SVG-заголовки | [ProtezImage](../src/components/ProtezImage/index.tsx), [ProtezVideo](../src/components/ProtezVideo/index.tsx), цільовий hook у [hooks](../src/hooks), [public](../public), [генератор Academy](../scripts/generate-academy-titles.mjs). |
| Слайдер, lazy rendering | [SlickCarousel](../src/islands/SlickCarousel/index.tsx), [SuspenseSection](../src/components/SuspenseSection/index.tsx), root та цільова секція. Зберігай межі клієнтських залежностей; додавай `use client` там, де потрібні browser API, state чи effects. |
| Форми, підписка, донати | [MailingList](../src/sections/_shared/MailingList/MailingList.tsx), [API routes](../app/api), [Nodemailer](../src/config/nodemailer.ts), [Donate](../src/sections/donate/Donate/index.tsx), [Button](../src/components/Button/index.tsx). |
| SEO, URL, tracking | [SEO helpers](../src/lib/seo.ts), [sitemap](../app/sitemap.ts), [robots](../app/robots.ts), [locale layout](../app/[locale]/layout.tsx), [middleware](../middleware.ts), [Next config](../next.config.js), [FacebookPixelEvents](../src/components/FacebookPixelEvents/index.jsx). |
| Збірка, env, інструменти | [README](../README.md), [package.json](../package.json), [Next config](../next.config.js), [TypeScript](../tsconfig.json), [ESLint](../.eslintrc.json), [Prettier](../.prettierrc.json), [workflows](../.github/workflows). |

Межі кегля текстових заголовків Home задають `--mobile-home-heading-max-size` та `--desktop-home-heading-max-size` у [root styles](../src/sections/home/_root/style.module.scss); локальні формули зменшують довгі рядки під доступну ширину.

[Header](../src/sections/_shared/Header/style.module.scss) на всіх сторінках: вгорі — білий текст на темному градієнті (на Home градієнт дає Hero, хедер прозорий до кінця Hero), після скролу — `frosted` із темним текстом, лого й кнопками. `--header-height` у [CSS tokens](../app/globals.css) задає висоту хедера, його градієнта й blur, градієнта Hero на Home та верхнього блоку посилань у бургері.

[Footer](../src/sections/_shared/Footer/index.tsx) спільний для всіх сторінок: лівий блок однаковий; `variant="academy"` для `/academy` і дочірніх сторінок дає контакти Academy та посилання на умови, `foundation` — контакти фонду для решти.

Білий фон body Home задають ті самі root styles. [SmokeWrapper](../src/sections/home/_root/SmokeWrapper) задає темний фон і білий текст усім блокам із димом, включно з MailingList; у світлих секціях Home диму немає. Прозорий варіант спільного Partners вмикається лише для Home; Footer зберігає власні кольори.

[AnimatedGlowBackground](../src/components/AnimatedGlowBackground) — спільна анімація фону Hero фінансового звіту та Sample Prostheses Costs на Home.

[GlassBackground](../src/components/GlassBackground) — скло для InNeed, SampleProsthesesCosts та OurPatients. Батьківська секція використовує клас `surface` із модуля стилів компонента; незалежні `fadeTop` / `fadeBottom` вмикають переходи до білого лише для фону. Світіння передавай усередину компонента, щоб воно згасало разом зі склом.
