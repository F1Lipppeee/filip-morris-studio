document.documentElement.classList.add('js');

/* ==========================================================================
   BY FILIP MORRIS — Liquid Chrome & Swiss Dark
   app.js — полный интерактив: i18n, темы, курсор, морфинг, плеер,
   модалка, калькулятор, Canvas «жидкий хром» и Motion Lab
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Утилиты
   * ------------------------------------------------------------------ */
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------ *
   *  i18n — словарь RU / EN / UA
   * ------------------------------------------------------------------ */
  const I18N = {
    ru: {
      'nav.flagship': 'Флагман',
      'nav.cases': 'Кейсы',
      'nav.calculator': 'Калькулятор',
      'nav.faq': 'FAQ',

      'header.status': 'Открыт к проектам · 2 слота',
      'header.cta': 'Обсудить проект',
      'theme.ice': 'Ледяной хром',
      'theme.arctic': 'Арктик Блю',
      'theme.gold': 'Платиновое золото',

      'hero.title': 'Проектирую цифровые продукты, в которых есть <span class="chrome-text__accent">логика</span>, <span class="chrome-text__accent">вес</span> и <span class="chrome-text__accent">характер</span>',
      'hero.subtitle': 'От идеи и прототипа до живого запуска в сети: нестандартная анимация, выверенная типографика и конверсия, которую видно в цифрах. Без воды и шаблонов.',
      'hero.btn1': 'Смотреть MorriSound',
      'hero.btn2': 'Написать в Telegram',
      'hero.tag1': 'UI/UX Дизайн',
      'hero.tag2': 'Веб-разработка',
      'hero.tag3': 'Интерактив и анимация',

      'flagship.title': 'MorriSound — кроссплатформенная музыкальная экосистема',
      'flagship.lead': 'Не макет, а живой продукт. Один код — три платформы: нативный десктоп, PWA для iOS и APK для Android. Внутри — инженерная глубина, а не картинки.',
      'flagship.f1.title': 'Прямой стриминг SoundCloud',
      'flagship.f1.text': 'Нативный аудио-пайплайн без посредников: поток, кэш и управление очередью.',
      'flagship.f2.title': '10-полосный Pro EQ',
      'flagship.f2.text': 'Реалтайм-обработка звука с пресетами и волновой визуализацией спектра.',
      'flagship.f3.title': 'Синхронное караоке LRCLIB',
      'flagship.f3.text': 'Построчная подсветка текста, синхронизированная с таймкодами трека.',
      'flagship.f4.title': 'Offline Vault',
      'flagship.f4.text': 'Локальное хранилище библиотеки и офлайн-режим без сети.',
      'flagship.f5.title': 'Listen Together на MQTT',
      'flagship.f5.text': 'Комнаты по 6-значному коду с живой синхронизацией воспроизведения.',
      'flagship.f6.title': '9 живых тем',
      'flagship.f6.text': 'Кастомизируемая система оформления с мгновенным переключением без перезагрузки.',
      'flagship.cta': 'Открыть сайт MorriSound',

      'ms.karaoke': 'Sound Drug · глубокий звук · только ты и ритм этой ночи',
      'ms.roomLabel': 'Код комнаты',

      'cases.title': 'Готовые архитектурные решения под ключ',
      'cases.lead': 'MorriSound — живой флагман. Остальные карточки — демонстрационные концепты, которые адаптируются под ваш бренд и запускаются как готовый продукт.',
      'cases.morrisound.sub': 'Кроссплатформенная музыкальная экосистема · PWA / APK / Windows',
      'cases.detail.sub': 'Премиум-автодетейлинг · лендинг под ключ',
      'cases.analytics.sub': 'AI / SaaS-платформа · веб-приложение под ключ',
      'cases.arena.sub': 'Киберспорт / ивент-арена · интерактивный промо-сайт',

      'tag.gaming': 'Гейминг',
      'tag.interactive': 'Интерактив',
      'tag.motion': 'Моушн',
      'tag.luxury': 'Люкс',
      'tag.editorial': 'Эдиториал',
      'tag.scroll3d': '3D Scroll',
      'tag.live': 'Live-продукт',
      'tag.music': 'Музыка',
      'tag.landing': 'Лендинг',
      'tag.conversion': 'Конверсия',
      'tag.automotive': 'Авто',
      'tag.ai': 'AI',
      'tag.saas': 'SaaS',
      'tag.dashboard': 'Дашборд',
      'tag.event': 'Ивент',

      'lab.title': 'Песочница ощущений',
      'lab.lead': 'Жидкий металл в реальном времени — качество кода, которое можно потрогать.',
      'lab.magnet': 'Магнит',
      'lab.shockwave': 'Ударная волна',
      'lab.gravity': 'Гравитация',
      'lab.impulse': 'Пустить импульс',


      'calc.title': 'Соберите проект за 30 секунд',
      'calc.lead': 'Три шага — и получите ориентировочную стоимость, сроки и готовое ТЗ для Telegram.',
      'calc.step1': 'Формат проекта',
      'calc.step2': 'Модули',
      'calc.step3': 'Срочность',
      'calc.f.landing': 'Лендинг с вау-эффектом',
      'calc.f.site': 'Многостраничный сайт студии/сервиса',
      'calc.f.app': 'Сложное Web-приложение / MVP',
      'calc.m.animations': 'Кастомные JS/Scroll анимации',
      'calc.m.design': 'Уникальный UI-кит и дизайн-система',
      'calc.m.api': 'Интеграция API / Telegram-ботов',
      'calc.m.perf': 'Оптимизация скорости 95+ PageSpeed',
      'calc.u.standard': 'Стандарт 5–7 дней',
      'calc.u.standard.note': 'спокойный ритм',
      'calc.u.rush': 'Срочный запуск 48–72 часа',
      'calc.u.rush.note': 'приоритетная очередь',
      'calc.receipt.title': 'Ориентировочный расчёт',
      'calc.receipt.format': 'Формат',
      'calc.receipt.modules': 'Модули',
      'calc.receipt.urgency': 'Срочность',
      'calc.receipt.price': 'Стоимость',
      'calc.receipt.time': 'Срок',
      'calc.receipt.note': 'Текст ТЗ сформируется автоматически.',
      'calc.none': '—',
      'calc.submit': 'Отправить расчёт в Telegram',
      'calc.from': 'от',

      'faq.title': 'Частые вопросы',
      'faq.q1': 'Сколько стоит проект и что входит в цену?',
      'faq.a1': 'Цена зависит от формата и модулей — воспользуйтесь калькулятором выше. В стоимость входит дизайн, вёрстка, анимации, адаптив и запуск в сеть. Фиксируем смету до старта: без скрытых доплат.',
      'faq.q2': 'Какие сроки реализации?',
      'faq.a2': 'Лендинг — от 5–7 дней, многостраничник — от 2 недель, Web-приложение/MVP — от месяца. Срочный запуск за 48–72 часа возможен по приоритетной очереди.',
      'faq.q3': 'Работаете ли вы с брендингом и айдентикой?',
      'faq.a3': 'Да. Дизайн-система, типографика, сетки и tone-of-voice — часть любого проекта. Если нужен только сайт на готовом бренде — тоже отлично.',
      'faq.q4': 'Как происходит оплата и передача исходников?',
      'faq.a4': 'Работаем поэтапно: предоплата, затем оплата по завершённым блокам. Все исходники, макеты и права передаются после финальной оплаты.',
      'faq.q5': 'Что нужно от меня, чтобы стартовать?',
      'faq.a5': 'Достаточно идеи или задачи. Бриф, структура, контент и стратегия — беру на себя. Свяжитесь в Telegram, и в тот же день получите план.',

      'cta.eyebrow': '// LIMITED — 2 SLOTS LEFT',
      'cta.title': 'Есть задача? Сделаем продукт, который продаёт.',
      'cta.sub': 'Напишите в Telegram — отвечу в течение пары часов и предложу план под ваш бюджет.',
      'cta.btn1': 'Написать в Telegram',
      'cta.btn2': 'Скопировать @philipmorris5ex',
      'cta.copied': 'Скопировано!',

      'footer.meta': '© 2026 · Liquid Chrome & Swiss Dark · All rights reserved',

      'modal.task': 'Задача ниши',
      'modal.solution': 'Архитектурное решение',
      'modal.result': 'Что получает клиент',

      'tg.title': 'Новый расчёт проекта',
      'tg.footer': 'Отправлено с сайта BY FILIP MORRIS',

      'aria.lang': 'Язык',
      'aria.themeEngine': 'Переключатель акцента',
      'aria.burger': 'Открыть меню',
      'aria.deviceTabs': 'Платформы MorriSound',
      'aria.msThemes': 'Темы MorriSound',
      'aria.ms.play': 'Воспроизвести / пауза',
      'aria.ms.copy': 'Скопировать код комнаты',
      'aria.physics': 'Режимы физики',
      'aria.modalClose': 'Закрыть',

      cases: {
        morrisound: {
          title: 'MorriSound',
          tag: 'Live Product · Music · PWA / APK',
          task: 'Независимой музыке нужна собственная экосистема: стриминг без посредников, проигрыватель, караоке и совместное прослушивание — на десктопе, iOS и Android.',
          solution: 'Один кодовый базис и три платформы: прямой стриминг SoundCloud, 10-полосный Pro EQ, синхронное караоке LRCLIB, offline-хранилище, комнаты Listen Together на MQTT и четыре живые темы. Внутри — реальные аудио-пайплайны, а не картинки.',
          result: 'Готовый живой продукт, который можно открыть и проверить: morrisound-site.vercel.app. Код комнаты 482 916 демонстрирует синхронизацию в реальном времени.'
        },
        detail: {
          title: 'APEX DETAIL',
          tag: 'Premium Detailing · Landing · Conversion',
          task: 'В премиальном автодетейлинге клиент выбирает глазами: ему нужен статус, ощущение материала и понятная запись, а не прайс-лист из десяти строк.',
          solution: 'Архитектура лендинга-витрины: контрастная крупная типографика, автомобиль как главный визуал, карточка услуги с фиксированной ценой, акцентная кнопка записи, блок «до / после», отзывы и короткий FAQ.',
          result: 'Готовое решение под ключ: подставляются логотип, палитра и реальные услуги — и лендинг можно запускать на трафик. Клиент получает воронку, а не набор секций.'
        },
        analytics: {
          title: 'NEXUS ANALYTICS',
          tag: 'AI · SaaS · Web App',
          task: 'SaaS-командам нужен интерфейс, который выдерживает плотность данных: десятки метрик, статусы, графики и быстрые решения без перегруженных таблиц.',
          solution: 'Архитектура продуктового дашборда: sidebar с навигацией, KPI-карточки, статус-бары, live-графики, таблица событий и тёмная тема с аккуратными акцентами. Всё собрано на модульной сетке и адаптируется под мобильные.',
          result: 'Готовая UI-основа для AI/SaaS-продукта: метрики читаются с первого взгляда, а интерфейс масштабируется под новые модули без редизайна.'
        },
        arena: {
          title: 'VORTEX ARENA',
          tag: 'Esports · Event · Interactive',
          task: 'Киберспортивному ивенту нужен сайт, который передаёт энергию арены ещё до начала матча: таймер, команды, сетка и ощущение live-трансляции.',
          solution: 'Архитектура промо-сайта: динамическая перспективная сетка, крупный таймер, карточки команд, неоново-металлические акценты, live-тикер и адаптивная сетка под мобильные экраны.',
          result: 'Готовый медийный концепт: визуал можно перекрасить под любой турнир или бренд, а структура уже держит внимание и ведёт к кнопке просмотра.'
        }
      }
    },

    en: {
      'nav.flagship': 'Flagship',
      'nav.cases': 'Cases',
      'nav.calculator': 'Calculator',
      'nav.faq': 'FAQ',

      'header.status': 'Open for projects · 2 slots',
      'header.cta': 'Discuss the project',
      'theme.ice': 'Ice Chrome',
      'theme.arctic': 'Arctic Blue',
      'theme.gold': 'Platinum Gold',

      'hero.title': 'I design digital products with <span class="chrome-text__accent">logic</span>, <span class="chrome-text__accent">weight</span> and <span class="chrome-text__accent">character</span>',
      'hero.subtitle': 'From idea and prototype to a live launch: unconventional animation, refined typography and conversion you can measure. No fluff, no templates.',
      'hero.btn1': 'Watch MorriSound',
      'hero.btn2': 'Message on Telegram',
      'hero.tag1': 'UI/UX Design',
      'hero.tag2': 'Web Development',
      'hero.tag3': 'Interaction & Motion',

      'flagship.title': 'MorriSound — a cross-platform music ecosystem',
      'flagship.lead': 'Not a mockup, but a living product. One codebase, three platforms: a native desktop app, a PWA for iOS and an APK for Android. Engineering depth inside, not pictures.',
      'flagship.f1.title': 'Direct SoundCloud streaming',
      'flagship.f1.text': 'A native audio pipeline without middlemen: streaming, cache and queue control.',
      'flagship.f2.title': '10-band Pro EQ',
      'flagship.f2.text': 'Realtime sound processing with presets and a wave spectrum visualization.',
      'flagship.f3.title': 'Synced LRCLIB karaoke',
      'flagship.f3.text': 'Line-by-line lyric highlighting synchronized to track timestamps.',
      'flagship.f4.title': 'Offline Vault',
      'flagship.f4.text': 'Local library storage and an offline mode for listening without a network.',
      'flagship.f5.title': 'Listen Together over MQTT',
      'flagship.f5.text': 'Rooms by a 6-digit code with live playback synchronization in real time.',
      'flagship.f6.title': '9 live themes',
      'flagship.f6.text': 'A customizable theming system with instant switching and no reload.',
      'flagship.cta': 'Open MorriSound site',

      'ms.karaoke': 'Sound Drug · deep sound · just you and the rhythm of tonight',
      'ms.roomLabel': 'Room code',

      'cases.title': 'Ready-made architecture, turnkey',
      'cases.lead': 'MorriSound is the live flagship. The other cards are demonstration concepts that adapt to your brand and launch as a finished product.',
      'cases.morrisound.sub': 'Cross-platform music ecosystem · PWA / APK / Windows',
      'cases.detail.sub': 'Premium auto detailing · turnkey landing page',
      'cases.analytics.sub': 'AI / SaaS platform · turnkey web app',
      'cases.arena.sub': 'Esports / event arena · interactive promo site',

      'tag.gaming': 'Gaming',
      'tag.interactive': 'Interactive',
      'tag.motion': 'Motion',
      'tag.luxury': 'Luxury',
      'tag.editorial': 'Editorial',
      'tag.scroll3d': '3D Scroll',
      'tag.live': 'Live product',
      'tag.music': 'Music',
      'tag.landing': 'Landing',
      'tag.conversion': 'Conversion',
      'tag.automotive': 'Automotive',
      'tag.ai': 'AI',
      'tag.saas': 'SaaS',
      'tag.dashboard': 'Dashboard',
      'tag.event': 'Event',

      'lab.title': 'Interactive Motion Lab',
      'lab.lead': 'Liquid metal in real time — code quality you can actually touch.',
      'lab.magnet': 'Magnet',
      'lab.shockwave': 'Shockwave',
      'lab.gravity': 'Gravity',
      'lab.impulse': 'Fire impulse',


      'calc.title': 'Build your project in 30 seconds',
      'calc.lead': 'Three steps to an estimated cost, timeline and a ready brief for Telegram.',
      'calc.step1': 'Project format',
      'calc.step2': 'Modules',
      'calc.step3': 'Urgency',
      'calc.f.landing': 'Wow-effect landing page',
      'calc.f.site': 'Multi-page studio/service site',
      'calc.f.app': 'Complex Web-app / MVP',
      'calc.m.animations': 'Custom JS/scroll animations',
      'calc.m.design': 'Unique UI kit & design system',
      'calc.m.api': 'API / Telegram bot integration',
      'calc.m.perf': '95+ PageSpeed optimization',
      'calc.u.standard': 'Standard 5–7 days',
      'calc.u.standard.note': 'steady pace',
      'calc.u.rush': 'Rush launch 48–72 hours',
      'calc.u.rush.note': 'priority queue',
      'calc.receipt.title': 'Estimated quote',
      'calc.receipt.format': 'Format',
      'calc.receipt.modules': 'Modules',
      'calc.receipt.urgency': 'Urgency',
      'calc.receipt.price': 'Cost',
      'calc.receipt.time': 'Timeline',
      'calc.receipt.note': 'The brief text is generated automatically.',
      'calc.none': '—',
      'calc.submit': 'Send quote to Telegram',
      'calc.from': 'from',

      'faq.title': 'Frequently asked questions',
      'faq.q1': 'How much does a project cost and what is included?',
      'faq.a1': 'The price depends on the format and modules — use the calculator above. The cost includes design, layout, animations, responsiveness and launch. We fix the estimate before starting: no hidden extras.',
      'faq.q2': 'What are the timelines?',
      'faq.a2': 'A landing page takes 5–7 days, a multi-page site about 2 weeks, and a Web-app/MVP about a month. A 48–72 hour rush launch is possible via the priority queue.',
      'faq.q3': 'Do you work with branding and identity?',
      'faq.a3': 'Yes. A design system, typography, grids and tone-of-voice are part of any project. If you only need a site on an existing brand — that works too.',
      'faq.q4': 'How do payment and source-file handover work?',
      'faq.a4': 'We work in stages: a deposit, then payment per completed block. All sources, mockups and rights are transferred after final payment.',
      'faq.q5': 'What do you need from me to start?',
      'faq.a5': 'Just an idea or a problem. The brief, structure, content and strategy are on me. Reach out on Telegram and get a plan the same day.',

      'cta.eyebrow': '// LIMITED — 2 SLOTS LEFT',
      'cta.title': 'Got a project? Let\u2019s build a product that sells.',
      'cta.sub': 'Message me on Telegram — I\u2019ll reply within a couple of hours with a plan that fits your budget.',
      'cta.btn1': 'Message on Telegram',
      'cta.btn2': 'Copy @philipmorris5ex',
      'cta.copied': 'Copied!',

      'footer.meta': '© 2026 · Liquid Chrome & Swiss Dark · All rights reserved',

      'modal.task': 'Niche challenge',
      'modal.solution': 'Solution architecture',
      'modal.result': 'What the client gets',

      'tg.title': 'New project estimate',
      'tg.footer': 'Sent from the BY FILIP MORRIS website',

      'aria.lang': 'Language',
      'aria.themeEngine': 'Accent switcher',
      'aria.burger': 'Open menu',
      'aria.deviceTabs': 'MorriSound platforms',
      'aria.msThemes': 'MorriSound themes',
      'aria.ms.play': 'Play / pause',
      'aria.ms.copy': 'Copy room code',
      'aria.physics': 'Physics modes',
      'aria.modalClose': 'Close',

      cases: {
        morrisound: {
          title: 'MorriSound',
          tag: 'Live Product · Music · PWA / APK',
          task: 'Independent music needed its own ecosystem: streaming without middlemen, a player, karaoke and listen-together sessions — on desktop, iOS and Android.',
          solution: 'One codebase, three platforms: direct SoundCloud streaming, a 10-band Pro EQ, synced LRCLIB karaoke, an offline vault, Listen Together rooms over MQTT and four live themes. Real audio pipelines inside, not mockups.',
          result: 'A live product you can open and test: morrisound-site.vercel.app. Room code 482 916 demonstrates realtime synchronisation.'
        },
        detail: {
          title: 'APEX DETAIL',
          tag: 'Premium Detailing · Landing · Conversion',
          task: 'In premium auto detailing the client chooses with their eyes: status, a sense of material and a clear booking flow matter more than a ten-line price list.',
          solution: 'A showcase landing architecture: bold contrasting typography, the car as the main visual, a service card with a fixed price, an accent booking button, a before/after block, reviews and a short FAQ.',
          result: 'A turnkey solution: drop in the logo, palette and real services, and the landing page is ready for traffic. The client gets a funnel, not a set of sections.'
        },
        analytics: {
          title: 'NEXUS ANALYTICS',
          tag: 'AI · SaaS · Web App',
          task: 'SaaS teams need an interface that handles data density: dozens of metrics, statuses, charts and fast decisions without overloaded tables.',
          solution: 'A product dashboard architecture: navigation sidebar, KPI cards, status bars, live charts, an event table and a dark theme with restrained accents. Everything sits on a modular grid and adapts to mobile.',
          result: 'A ready UI foundation for an AI/SaaS product: metrics read at a glance, and the interface scales to new modules without a redesign.'
        },
        arena: {
          title: 'VORTEX ARENA',
          tag: 'Esports · Event · Interactive',
          task: 'An esports event needs a site that carries arena energy before the match starts: a timer, teams, a bracket and the feel of a live broadcast.',
          solution: 'A promo-site architecture: a dynamic perspective grid, a large timer, team cards, neon-metal accents, a live ticker and an adaptive grid for mobile screens.',
          result: 'A ready media concept: the visuals can be recoloured for any tournament or brand, while the structure already holds attention and leads to the watch button.'
        }
      }
    },

    ua: {
      'nav.flagship': 'Флагман',
      'nav.cases': 'Кейси',
      'nav.calculator': 'Калькулятор',
      'nav.faq': 'FAQ',

      'header.status': 'Відкритий до проєктів · 2 слоти',
      'header.cta': 'Обговорити проєкт',
      'theme.ice': 'Крижаний хром',
      'theme.arctic': 'Арктик Блю',
      'theme.gold': 'Платинове золото',

      'hero.title': 'Проєктую цифрові продукти, у яких є <span class="chrome-text__accent">логіка</span>, <span class="chrome-text__accent">вага</span> і <span class="chrome-text__accent">характер</span>',
      'hero.subtitle': 'Від ідеї та прототипу до живого запуску в мережі: нестандартна анімація, вивірена типографіка і конверсія, яку видно в цифрах. Без води і шаблонів.',
      'hero.btn1': 'Дивитись MorriSound',
      'hero.btn2': 'Написати в Telegram',
      'hero.tag1': 'UI/UX Дизайн',
      'hero.tag2': 'Веб-розробка',
      'hero.tag3': 'Інтерактив і анімація',

      'flagship.title': 'MorriSound — кроссплатформова музична екосистема',
      'flagship.lead': 'Не макет, а живий продукт. Один код — три платформи: нативний десктоп, PWA для iOS та APK для Android. Всередині — інженерна глибина, а не картинки.',
      'flagship.f1.title': 'Прямий стримінг SoundCloud',
      'flagship.f1.text': 'Нативний аудіо-пайплайн без посередників: потік, кеш і керування чергою.',
      'flagship.f2.title': '10-смуговий Pro EQ',
      'flagship.f2.text': 'Обробка звуку в реальному часі з пресетами та хвильовою візуалізацією спектра.',
      'flagship.f3.title': 'Синхронне караоке LRCLIB',
      'flagship.f3.text': 'Порядкове підсвічування тексту, синхронізоване з таймкодами треку.',
      'flagship.f4.title': 'Offline Vault',
      'flagship.f4.text': 'Локальне сховище бібліотеки та офлайн-режим без мережі.',
      'flagship.f5.title': 'Listen Together на MQTT',
      'flagship.f5.text': 'Кімнати за 6-значним кодом із живою синхронізацією відтворення.',
      'flagship.f6.title': '9 живих тем',
      'flagship.f6.text': 'Кастомізована система оформлення з миттєвим перемиканням без перезавантаження.',
      'flagship.cta': 'Відкрити сайт MorriSound',

      'ms.karaoke': 'Sound Drug · глибокий звук · тільки ти і ритм цієї ночі',
      'ms.roomLabel': 'Код кімнати',

      'cases.title': 'Готові архітектурні рішення під ключ',
      'cases.lead': 'MorriSound — живий флагман. Інші картки — демонстраційні концепти, які адаптуються під ваш бренд і запускаються як готовий продукт.',
      'cases.morrisound.sub': 'Кросплатформна музична екосистема · PWA / APK / Windows',
      'cases.detail.sub': 'Преміум-автодетейлінг · лендинг під ключ',
      'cases.analytics.sub': 'AI / SaaS-платформа · веб-застосунок під ключ',
      'cases.arena.sub': 'Кіберспорт / івент-арена · інтерактивний промо-сайт',

      'tag.gaming': 'Геймінг',
      'tag.interactive': 'Інтерактив',
      'tag.motion': 'Моушн',
      'tag.luxury': 'Люкс',
      'tag.editorial': 'Едиторіал',
      'tag.scroll3d': '3D Scroll',
      'tag.live': 'Live-продукт',
      'tag.music': 'Музика',
      'tag.landing': 'Лендинг',
      'tag.conversion': 'Конверсія',
      'tag.automotive': 'Авто',
      'tag.ai': 'AI',
      'tag.saas': 'SaaS',
      'tag.dashboard': 'Дашборд',
      'tag.event': 'Івент',

      'lab.title': 'Пісочниця відчуттів',
      'lab.lead': 'Рідкий метал у реальному часі — якість коду, яку можна відчути на дотик.',
      'lab.magnet': 'Магніт',
      'lab.shockwave': 'Ударна хвиля',
      'lab.gravity': 'Гравітація',
      'lab.impulse': 'Запустити імпульс',


      'calc.title': 'Зберіть проєкт за 30 секунд',
      'calc.lead': 'Три кроки — і ви отримаєте орієнтовну вартість, терміни та готове ТЗ для Telegram.',
      'calc.step1': 'Формат проєкту',
      'calc.step2': 'Модулі',
      'calc.step3': 'Терміновість',
      'calc.f.landing': 'Лендинг з вау-ефектом',
      'calc.f.site': 'Багатосторінковий сайт студії/сервісу',
      'calc.f.app': 'Складний Web-застосунок / MVP',
      'calc.m.animations': 'Кастомні JS/Scroll анімації',
      'calc.m.design': 'Унікальний UI-кіт і дизайн-система',
      'calc.m.api': 'Інтеграція API / Telegram-ботів',
      'calc.m.perf': 'Оптимізація швидкості 95+ PageSpeed',
      'calc.u.standard': 'Стандарт 5–7 днів',
      'calc.u.standard.note': 'спокійний ритм',
      'calc.u.rush': 'Терміновий запуск 48–72 години',
      'calc.u.rush.note': 'пріоритетна черга',
      'calc.receipt.title': 'Орієнтовний розрахунок',
      'calc.receipt.format': 'Формат',
      'calc.receipt.modules': 'Модулі',
      'calc.receipt.urgency': 'Терміновість',
      'calc.receipt.price': 'Вартість',
      'calc.receipt.time': 'Термін',
      'calc.receipt.note': 'Текст ТЗ формується автоматично.',
      'calc.none': '—',
      'calc.submit': 'Надіслати розрахунок у Telegram',
      'calc.from': 'від',

      'faq.title': 'Часті запитання',
      'faq.q1': 'Скільки коштує проєкт і що входить у ціну?',
      'faq.a1': 'Ціна залежить від формату та модулів — скористайтеся калькулятором вище. У вартість входить дизайн, верстка, анімації, адаптив і запуск у мережу. Фіксуємо кошторис до старту: без прихованих доплат.',
      'faq.q2': 'Які терміни реалізації?',
      'faq.a2': 'Лендинг — від 5–7 днів, багатосторінник — від 2 тижнів, Web-застосунок/MVP — від місяця. Терміновий запуск за 48–72 години можливий за пріоритетною чергою.',
      'faq.q3': 'Чи працюєте ви з брендингом та айдентикою?',
      'faq.a3': 'Так. Дизайн-система, типографіка, сітки й tone-of-voice — частина будь-якого проєкту. Якщо потрібен лише сайт на готовому бренді — теж чудово.',
      'faq.q4': 'Як відбувається оплата та передача вихідників?',
      'faq.a4': 'Працюємо поетапно: передоплата, потім оплата за завершеними блоками. Усі вихідники, макети та права передаються після фінальної оплати.',
      'faq.q5': 'Що потрібно від мене, щоб стартувати?',
      'faq.a5': 'Достатньо ідеї чи задачі. Бриф, структура, контент і стратегія — на мені. Напишіть у Telegram — і того ж дня отримаєте план.',

      'cta.eyebrow': '// LIMITED — 2 SLOTS LEFT',
      'cta.title': 'Є задача? Зробимо продукт, який продає.',
      'cta.sub': 'Напишіть у Telegram — відповім за пару годин і запропоную план під ваш бюджет.',
      'cta.btn1': 'Написати в Telegram',
      'cta.btn2': 'Скопіювати @philipmorris5ex',
      'cta.copied': 'Скопійовано!',

      'footer.meta': '© 2026 · Liquid Chrome & Swiss Dark · All rights reserved',

      'modal.task': 'Задача ніші',
      'modal.solution': 'Архітектурне рішення',
      'modal.result': 'Що отримує клієнт',

      'tg.title': 'Новий розрахунок проєкту',
      'tg.footer': 'Надіслано з сайту BY FILIP MORRIS',

      'aria.lang': 'Мова',
      'aria.themeEngine': 'Перемикач акценту',
      'aria.burger': 'Відкрити меню',
      'aria.deviceTabs': 'Платформи MorriSound',
      'aria.msThemes': 'Теми MorriSound',
      'aria.ms.play': 'Відтворити / пауза',
      'aria.ms.copy': 'Скопіювати код кімнати',
      'aria.physics': 'Режими фізики',
      'aria.modalClose': 'Закрити',

      cases: {
        morrisound: {
          title: 'MorriSound',
          tag: 'Live Product · Music · PWA / APK',
          task: 'Незалежній музиці потрібна власна екосистема: стрімінг без посередників, плеєр, караоке й спільне прослуховування — на десктопі, iOS та Android.',
          solution: 'Один кодовий базис і три платформи: прямий стрімінг SoundCloud, 10-смуговий Pro EQ, синхронне караоке LRCLIB, offline-сховище, кімнати Listen Together на MQTT і чотири живі теми. Усередині — реальні аудіо-пайплайни, а не картинки.',
          result: 'Готовий живий продукт, який можна відкрити й перевірити: morrisound-site.vercel.app. Код кімнати 482 916 демонструє синхронізацію в реальному часі.'
        },
        detail: {
          title: 'APEX DETAIL',
          tag: 'Premium Detailing · Landing · Conversion',
          task: 'У преміум-автодетейлінгу клієнт обирає очима: йому потрібні статус, відчуття матеріалу й зрозумілий запис, а не прайс-лист із десяти рядків.',
          solution: 'Архітектура лендингу-вітрини: контрастна велика типографіка, автомобіль як головний візуал, картка послуги з фіксованою ціною, акцентна кнопка запису, блок «до / після», відгуки й короткий FAQ.',
          result: 'Готове рішення під ключ: підставляються логотип, палітра й реальні послуги — і лендинг можна запускати на трафік. Клієнт отримує воронку, а не набір секцій.'
        },
        analytics: {
          title: 'NEXUS ANALYTICS',
          tag: 'AI · SaaS · Web App',
          task: 'SaaS-командам потрібен інтерфейс, що витримує щільність даних: десятки метрик, статуси, графіки й швидкі рішення без перевантажених таблиць.',
          solution: 'Архітектура продуктового дашборда: sidebar з навігацією, KPI-картки, статус-бари, live-графіки, таблиця подій і темна тема з акуратними акцентами. Усе зібрано на модульній сітці й адаптується під мобільні.',
          result: 'Готова UI-основа для AI/SaaS-продукту: метрики читаються з першого погляду, а інтерфейс масштабується під нові модулі без редизайну.'
        },
        arena: {
          title: 'VORTEX ARENA',
          tag: 'Esports · Event · Interactive',
          task: 'Кіберспортивному івенту потрібен сайт, який передає енергію арени ще до початку матчу: таймер, команди, сітка й відчуття live-трансляції.',
          solution: 'Архітектура промо-сайту: динамічна перспективна сітка, великий таймер, картки команд, неоново-металеві акценти, live-тікер і адаптивна сітка під мобільні екрани.',
          result: 'Готовий медійний концепт: візуал можна перефарбувати під будь-який турнір або бренд, а структура вже тримає увагу й веде до кнопки перегляду.'
        }
      }
    }
  };

  /* ------------------------------------------------------------------ *
   *  Состояние
   * ------------------------------------------------------------------ */
  const state = {
    lang: localStorage.getItem('bffm_lang') || 'ru',
    theme: localStorage.getItem('bffm_theme') || 'ice-chrome'
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.ru[key] ?? key);

  /* ------------------------------------------------------------------ *
   *  Деньги и дни (локализованные формы)
   * ------------------------------------------------------------------ */
  function daysWord(n) {
    if (state.lang === 'en') return n === 1 ? 'day' : 'days';
    if (state.lang === 'ua') {
      if (n % 10 === 1 && n % 100 !== 11) return 'день';
      if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return 'дні';
      return 'днів';
    }
    if (n % 10 === 1 && n % 100 !== 11) return 'день';
    if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return 'дня';
    return 'дней';
  }

  function fmtMoney(usd) {
    return '$' + Math.round(usd).toLocaleString('en-US');
  }

  /* ------------------------------------------------------------------ *
   *  i18n — применение
   * ------------------------------------------------------------------ */
  function applyI18n() {
    document.documentElement.lang = state.lang === 'ua' ? 'uk' : state.lang;

    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v != null) el.textContent = v;
    });
    $$('[data-i18n-html]').forEach((el) => {
      const v = t(el.dataset.i18nHtml);
      if (v != null) el.innerHTML = v;
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const v = t(el.dataset.i18nAria);
      if (v != null) el.setAttribute('aria-label', v);
    });

    updateLangButtons();
    $$('[data-theme-btn]').forEach((b) => {
      const key = { 'ice-chrome': 'theme.ice', 'arctic-blue': 'theme.arctic', 'platinum-gold': 'theme.gold' }[b.dataset.theme];
      if (key) b.title = t(key);
    });
    renderCalculator();
    if (modalOpenKey) fillModal(modalOpenKey);
  }

  function updateLangButtons() {
    $$('[data-lang]').forEach((b) => {
      const on = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function setLang(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    localStorage.setItem('bffm_lang', lang);
    applyI18n();
  }

  /* ------------------------------------------------------------------ *
   *  Theme Engine (localStorage)
   * ------------------------------------------------------------------ */
  function applyTheme(theme, persist = true) {
    const map = { 'ice-chrome': '#E2E8F0', 'arctic-blue': '#38BDF8', 'platinum-gold': '#E5D3B3' };
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = map[theme] || '#E2E8F0';
    $$('[data-theme-btn]').forEach((b) => {
      const on = b.dataset.theme === theme;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (persist) localStorage.setItem('bffm_theme', theme);
    // Мгновенно сообщаем Canvas-сцене о смене палитры
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
  }

  /* ------------------------------------------------------------------ *
   *  Кастомный магнитный курсор
   * ------------------------------------------------------------------ */
  function initCursor() {
    const cursor = $('#custom-cursor');
    if (!cursor || !FINE_POINTER) return;

    let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    let tx = cx, ty = cy, rafId = null;

    const loop = () => {
      cx += (tx - cx) * 0.25;
      cy += (ty - cy) * 0.25;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (rafId == null) rafId = requestAnimationFrame(loop);
    }, { passive: true });

    window.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, [data-case], [data-copy]');
      cursor.classList.toggle('is-hover', !!interactive);
    });
    window.addEventListener('mousedown', () => cursor.classList.add('is-down'));
    window.addEventListener('mouseup', () => cursor.classList.remove('is-down'));
  }

  /* Магнитный эффект кнопок и карточек */
  function initMagnetic() {
    if (!FINE_POINTER) return;
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2);
        const y = (e.clientY - r.top - r.height / 2);
        el.style.transform = `translate(${(x * 0.18).toFixed(1)}px, ${(y * 0.18).toFixed(1)}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
    $$('[data-magnetic-weak]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2);
        const y = (e.clientY - r.top - r.height / 2);
        el.style.transform = `translate(${(x * 0.06).toFixed(1)}px, ${(y * 0.06).toFixed(1)}px)`;
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ------------------------------------------------------------------ *
   *  Шапка: скролл + мобильное меню
   * ------------------------------------------------------------------ */
  function initHeader() {
    const header = $('#header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    }, { passive: true });

    const burger = $('#burger');
    const menu = $('#mobile-menu');
    const closeMenu = () => {
      menu.hidden = true;
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    };
    burger.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('#mobile-menu [data-nav]').forEach((a) => a.addEventListener('click', closeMenu));
  }

  /* ------------------------------------------------------------------ *
   *  Scroll-reveal
   * ------------------------------------------------------------------ */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    $$('[data-reveal]').forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------ *
   *  Device Morphing Stage (табы + 3D-наклон + параллакс при скролле)
   * ------------------------------------------------------------------ */
  function initDeviceMorph() {
    const frame = $('#device-frame');
    const stage = $('#flagship-stage');
    const flagship = $('#flagship');
    if (!frame || !stage || !flagship) return;

    $$('.device-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $$('.device-tab').forEach((x) => {
          x.classList.toggle('is-active', x === tab);
          x.setAttribute('aria-selected', String(x === tab));
        });
        frame.dataset.device = tab.dataset.device;
      });
    });

    let rx = 0, ry = 0, trx = 0, tryVal = 0;
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      trx = -py * 10;
      tryVal = px * 14;
    });
    stage.addEventListener('mouseleave', () => { trx = 0; tryVal = 0; });

    (function tiltLoop() {
      rx += (trx - rx) * 0.12;
      ry += (tryVal - ry) * 0.12;
      const rect = flagship.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const delta = rect.top + rect.height / 2 - vh / 2;
      const py = clamp(delta * -0.05, -28, 28);
      frame.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      frame.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      frame.style.setProperty('--py', py.toFixed(2) + 'px');
      requestAnimationFrame(tiltLoop);
    })();
  }

  /* ------------------------------------------------------------------ *
   *  Плеер MorriSound (play/pause, прогресс, караоке, 4 темы, код)
   * ------------------------------------------------------------------ */
  function initMorriPlayer() {
    const screen = $('.device-screen');
    const playBtn = $('[data-play]');
    if (!screen || !playBtn) return;

    let playing = false;
    let elapsed = 0;
    let timerId = null;
    const TOTAL = 102; // 1:42

    const progress = $('[data-progress]');
    const timeEl = $('[data-time]');

    function renderTime() {
      const cur = elapsed % TOTAL;
      const pct = (cur / TOTAL) * 100;
      const m = Math.floor(cur / 60);
      const s = Math.floor(cur % 60);
      if (progress) progress.style.width = pct.toFixed(2) + '%';
      if (timeEl) timeEl.textContent = m + ':' + String(s).padStart(2, '0');
    }

    function stop() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function start() {
      stop();
      timerId = setInterval(() => {
        elapsed += 0.1;
        renderTime();
      }, 100);
    }

    playBtn.addEventListener('click', () => {
      playing = !playing;
      screen.classList.toggle('is-playing', playing);
      playBtn.setAttribute('aria-pressed', String(playing));
      if (playing) start(); else stop();
    });

    // 4 темы MorriSound
    $$('.ms-theme').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.ms-theme').forEach((b) => b.classList.toggle('is-active', b === btn));
        screen.dataset.activeTheme = btn.dataset.msTheme;
      });
    });
  }

  /* ------------------------------------------------------------------ *
   *  Модалка разбора кейса
   * ------------------------------------------------------------------ */
  let modalOpenKey = null;

  function fillModal(key) {
    const data = I18N[state.lang].cases[key];
    if (!data) return;
    $('#case-modal-title').textContent = data.title;
    $('#case-modal-tag').textContent = data.tag;
    $('#case-modal-task').textContent = data.task;
    $('#case-modal-solution').textContent = data.solution;
    $('#case-modal-result').textContent = data.result;
  }

  function initModal() {
    const modal = $('#case-modal');
    const open = (key) => {
      modalOpenKey = key;
      fillModal(key);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      modalOpenKey = null;
    };

    $$('.case-card').forEach((card) => {
      card.addEventListener('click', () => open(card.dataset.case));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card.dataset.case); }
      });
    });
    $$('[data-modal-close]').forEach((el) => el.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
  }

  /* ------------------------------------------------------------------ *
   *  Копирование в буфер (код комнаты, @telegram)
   * ------------------------------------------------------------------ */
  function initCopy() {
    const copyText = (text) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise((res, rej) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); res(); } catch (e) { rej(e); }
        document.body.removeChild(ta);
      });
    };

    $$('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await copyText(btn.dataset.copy);
          btn.classList.add('is-copied');
          const label = btn.querySelector('[data-copy-label]');
          if (label) {
            const original = t('cta.btn2');
            label.textContent = t('cta.copied');
            setTimeout(() => { label.textContent = original; }, 1600);
          }
          setTimeout(() => btn.classList.remove('is-copied'), 1600);
        } catch (e) { /* ignore */ }
      });
    });
  }

  /* ------------------------------------------------------------------ *
   *  Калькулятор + валюта + ТЗ в Telegram
   * ------------------------------------------------------------------ */
  function getCalc() {
    const format = $('input[name="format"]:checked');
    const modules = $$('input[name="module"]:checked');
    const urgency = $('input[name="urgency"]:checked');
    const base = Number(format.dataset.base);
    const baseDays = Number(format.dataset.days);
    let addPrice = 0, addDays = 0;
    modules.forEach((m) => { addPrice += Number(m.dataset.price); addDays += Number(m.dataset.days); });
    const totalUSD = Math.round((base + addPrice) * Number(urgency.dataset.mult));
    const totalDays = urgency.value === 'rush' ? 3 : (baseDays + addDays);
    return { format, modules, urgency, totalUSD, totalDays };
  }

  function renderCalculator() {
    const calc = getCalc();

    $$('input[name="format"]').forEach((input) => {
      const em = input.closest('.calc-option').querySelector('.calc-option__price');
      const money = fmtMoney(Number(input.dataset.base));
      em.textContent = t('calc.from') + ' ' + money + ' · ' + input.dataset.days + ' ' + daysWord(Number(input.dataset.days));
    });

    const modNames = calc.modules.map((m) => t('calc.m.' + m.value));
    $('#calc-format').textContent = t('calc.f.' + calc.format.value);
    $('#calc-modules').textContent = modNames.length ? modNames.join(', ') : t('calc.none');
    $('#calc-urgency').textContent = t('calc.u.' + calc.urgency.value);
    $('#calc-price').textContent = fmtMoney(calc.totalUSD);
    $('#calc-days').textContent = calc.totalDays + ' ' + daysWord(calc.totalDays);
  }

  function buildTZText(calc) {
    const modNames = calc.modules.map((m) => t('calc.m.' + m.value));
    return [
      '🚀 ' + t('tg.title'),
      '',
      t('calc.receipt.format') + ': ' + t('calc.f.' + calc.format.value),
      t('calc.receipt.modules') + ': ' + (modNames.length ? modNames.join(', ') : t('calc.none')),
      t('calc.receipt.urgency') + ': ' + t('calc.u.' + calc.urgency.value),
      t('calc.receipt.price') + ': ' + fmtMoney(calc.totalUSD),
      t('calc.receipt.time') + ': ' + calc.totalDays + ' ' + daysWord(calc.totalDays),
      '',
      t('tg.footer')
    ].join('\n');
  }

  function initCalculator() {
    const form = $('#calculator-form');
    form.addEventListener('change', renderCalculator);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const calc = getCalc();
      const url = 'https://t.me/philipmorris5ex?text=' + encodeURIComponent(buildTZText(calc));
      window.open(url, '_blank', 'noopener');
    });
    renderCalculator();
  }

  /* ------------------------------------------------------------------ *
   *  Canvas «Жидкий хром» — 3D-сфера из частиц и сетки (Hero)
   *  Оригинальная геометрия сетки + палитра активной темы
   * ------------------------------------------------------------------ */
  function initLiquidChrome() {
    const canvas = $('#liquid-chrome');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const host = canvas.parentElement;
    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Палитры совпадают с CSS-переменными тем
    const PALETTES = {
      'ice-chrome': {
        light: [255, 255, 255],
        accent: [226, 232, 240],
        accent2: [148, 163, 184],
        rim: [203, 213, 225],
        deep: [8, 11, 16],
        glow: [226, 232, 240]
      },
      'arctic-blue': {
        light: [240, 249, 255],
        accent: [56, 189, 248],
        accent2: [2, 132, 199],
        rim: [125, 211, 252],
        deep: [3, 10, 20],
        glow: [56, 189, 248]
      },
      'platinum-gold': {
        light: [255, 250, 240],
        accent: [229, 211, 179],
        accent2: [212, 175, 55],
        rim: [246, 236, 218],
        deep: [16, 13, 8],
        glow: [212, 175, 55]
      }
    };

    let pal = PALETTES['ice-chrome'];
    function readTheme() {
      pal = PALETTES[document.documentElement.dataset.theme] || PALETTES['ice-chrome'];
    }
    document.addEventListener('themechange', readTheme);
    readTheme();

    const rgba = (c, a = 1) => 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
    const mix = (a, b, t) => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];

    let W = 0, H = 0, dpr = 1, r = 0;
    const mouse = { x: 0, y: 0 };
    const tilt = { rx: 0, ry: 0, tx: 0, ty: 0 };
    let spinY = 0;

    // Оригинальная сетка сферы: 34 параллели × 58 меридианов
    const ROWS = 34, COLS = 58;
    const stride = COLS + 1;
    const unit = new Float32Array((ROWS + 1) * stride * 3);
    let k = 0;
    for (let i = 0; i <= ROWS; i++) {
      const th = Math.PI * i / ROWS;
      const st = Math.sin(th), ct = Math.cos(th);
      for (let j = 0; j <= COLS; j++) {
        const ph = 2 * Math.PI * j / COLS;
        unit[k++] = st * Math.cos(ph);
        unit[k++] = ct;
        unit[k++] = st * Math.sin(ph);
      }
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      r = Math.min(W, H) * 0.5 * 0.74;
    }
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    host.addEventListener('mousemove', (e) => {
      const rect = host.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width - 0.5;
      mouse.y = (e.clientY - rect.top) / rect.height - 0.5;
    });
    host.addEventListener('mouseleave', () => { mouse.x = 0; mouse.y = 0; });

    const light = (() => {
      const v = [0.5, 0.55, 0.68];
      const l = Math.hypot(v[0], v[1], v[2]);
      return [v[0] / l, v[1] / l, v[2] / l];
    })();

    // Металлический оттенок граней на основе палитры темы
    function chromeShade(t) {
      const d = Math.min(1, t);
      const s = Math.max(0, t - 1);
      let col = d < 0.6
        ? mix(pal.deep, pal.accent2, d / 0.6)
        : mix(pal.accent2, pal.accent, (d - 0.6) / 0.4);
      const spec = Math.min(1, s * 0.85 + Math.max(0, d - 0.78) * 0.7);
      col = mix(col, pal.light, spec);
      return 'rgb(' + col[0] + ',' + col[1] + ',' + col[2] + ')';
    }

    const px = new Float32Array((ROWS + 1) * stride);
    const py = new Float32Array((ROWS + 1) * stride);
    const pz = new Float32Array((ROWS + 1) * stride);
    const shade = new Float32Array((ROWS + 1) * stride);

    function render() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, r * 1.6);
      bg.addColorStop(0, rgba(pal.glow, 0.14));
      bg.addColorStop(1, rgba(pal.glow, 0));
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      tilt.tx += (mouse.y * 0.9 - tilt.tx) * 0.06;
      tilt.ty += (mouse.x * 1.2 - tilt.ty) * 0.06;
      if (!REDUCED) spinY += 0.0045;

      const cx = W / 2, cy = H / 2;
      const cosX = Math.cos(tilt.tx), sinX = Math.sin(tilt.tx);
      const cosY = Math.cos(spinY + tilt.ty), sinY = Math.sin(spinY + tilt.ty);

      for (let i = 0; i <= ROWS; i++) {
        for (let j = 0; j <= COLS; j++) {
          const idx = (i * stride + j) * 3;
          const x = unit[idx], y = unit[idx + 1], z = unit[idx + 2];
          const x1 = x * cosY + z * sinY;
          const z1 = -x * sinY + z * cosY;
          const y2 = y * cosX - z1 * sinX;
          const z2 = y * sinX + z1 * cosX;
          const oi = i * stride + j;
          px[oi] = cx + x1 * r;
          py[oi] = cy + y2 * r;
          pz[oi] = z2;
          const d = Math.max(0, x1 * light[0] + y2 * light[1] + z2 * light[2]);
          const rx = 2 * d * light[0] - x1;
          const ry = 2 * d * light[1] - y2;
          const rz = 2 * d * light[2] - z2;
          const spec = Math.pow(Math.max(0, rz), 42);
          shade[oi] = d + spec * 1.5;
        }
      }

      // Грани сетки
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          const a = i * stride + j;
          const b = a + 1;
          const c = a + stride;
          const dd = a + stride + 1;
          if ((pz[a] + pz[b] + pz[c] + pz[dd]) / 4 < 0) continue; // back-face cull
          ctx.fillStyle = chromeShade((shade[a] + shade[b] + shade[c] + shade[dd]) / 4);
          ctx.beginPath();
          ctx.moveTo(px[a], py[a]);
          ctx.lineTo(px[b], py[b]);
          ctx.lineTo(px[dd], py[dd]);
          ctx.lineTo(px[c], py[c]);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = rgba(pal.rim, 0.13);
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Узлы-частицы на передней полусфере
      ctx.save();
      for (let i = 0; i <= ROWS; i += 2) {
        for (let j = 0; j <= COLS; j += 2) {
          const oi = i * stride + j;
          const z = pz[oi];
          if (z <= 0.05) continue;
          const size = 0.7 + z * 1.1;
          ctx.fillStyle = rgba(mix(pal.accent, pal.light, z * 0.85), 0.16 + z * 0.5);
          ctx.fillRect(px[oi] - size / 2, py[oi] - size / 2, size, size);
        }
      }
      ctx.restore();

      requestAnimationFrame(render);
    }
    render();
  }

  /* ------------------------------------------------------------------ *
   *  Motion Lab — жидкий металл (#fluid-lab)
   * ------------------------------------------------------------------ */
  function initFluidLab() {
    const canvas = $('#fluid-lab');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const host = canvas.parentElement;

    let W = 0, H = 0, dpr = 1;
    let mode = 'magnet';
    const STEP = 26;
    let cols = 0, rows = 0;
    let points = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let ripples = [];

    let fps = 60;
    let fpsAccum = 0, fpsFrames = 0, lastT = performance.now();

    function build() {
      cols = Math.ceil(W / STEP) + 1;
      rows = Math.ceil(H / STEP) + 1;
      points = [];
      for (let i = 0; i <= rows; i++) {
        for (let j = 0; j <= cols; j++) {
          const hx = j * STEP, hy = i * STEP;
          points.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 });
        }
      }
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      build();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    host.addEventListener('mousemove', (e) => {
      const rect = host.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    host.addEventListener('mouseleave', () => { mouse.active = false; });
    host.addEventListener('click', (e) => {
      const rect = host.getBoundingClientRect();
      shock(e.clientX - rect.left, e.clientY - rect.top);
    });

    function shock(x, y) {
      ripples.push({ x, y, r: 0, max: Math.max(W, H) * 0.8 });
    }

    function physics() {
      const R = 150;
      const damp = 0.86;
      for (const p of points) {
        let fx = (p.hx - p.x) * 0.04;
        let fy = (p.hy - p.y) * 0.04;

        if (mouse.active && mode !== 'shockwave') {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = 1 - d / R;
            if (mode === 'magnet') {
              fx += (dx / d) * f * 15;
              fy += (dy / d) * f * 15;
            } else if (mode === 'gravity') {
              fx -= (dx / d) * f * 13;
              fy -= (dy / d) * f * 13;
            }
          }
        }

        for (const rip of ripples) {
          const dx = p.x - rip.x, dy = p.y - rip.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const band = Math.abs(d - rip.r);
          if (band < 44) {
            const f = (1 - band / 44) * 30;
            fx += (dx / d) * f;
            fy += (dy / d) * f;
          }
        }

        p.vx = (p.vx + fx) * damp;
        p.vy = (p.vy + fy) * damp;
        p.x += p.vx;
        p.y += p.vy;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 7;
        if (ripples[i].r > ripples[i].max) ripples.splice(i, 1);
      }
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(203,213,225,0.10)';
      for (let i = 0; i <= rows; i++) {
        ctx.beginPath();
        for (let j = 0; j <= cols; j++) {
          const p = points[i * (cols + 1) + j];
          if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      for (let j = 0; j <= cols; j++) {
        ctx.beginPath();
        for (let i = 0; i <= rows; i++) {
          const p = points[i * (cols + 1) + j];
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      for (const p of points) {
        const dx = p.x - p.hx, dy = p.y - p.hy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 4) {
          ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.5, dist / 60).toFixed(3) + ')';
          ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        }
      }
    }

    function loop(now) {
      const dt = now - lastT; lastT = now;
      fpsAccum += dt; fpsFrames++;
      if (fpsAccum >= 500) {
        fps = Math.round(fpsFrames * 1000 / fpsAccum);
        fpsAccum = 0; fpsFrames = 0;
        const fpsEl = $('[data-fps]');
        const msEl = $('[data-ms]');
        if (fpsEl) fpsEl.textContent = fps + ' FPS';
        if (msEl) msEl.textContent = '< ' + Math.round(1000 / Math.max(fps, 1)) + 'ms';
      }
      physics();
      draw();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    $$('#motion-lab .physics-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#motion-lab .physics-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        mode = btn.dataset.mode;
      });
    });
    const impulse = $('#motion-lab [data-impulse]');
    if (impulse) {
      impulse.addEventListener('click', () => {
        shock(W / 2 + (Math.random() - 0.5) * W * 0.4, H / 2 + (Math.random() - 0.5) * H * 0.4);
      });
    }
  }

  /* ------------------------------------------------------------------ *
   *  Инициализация
   * ------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme, false);
    applyI18n();

    $$('[data-theme-btn]').forEach((b) => b.addEventListener('click', () => applyTheme(b.dataset.theme)));
    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

    initCursor();
    initMagnetic();
    initHeader();
    initReveal();
    initDeviceMorph();
    initMorriPlayer();
    initModal();
    initCopy();
    initCalculator();
    initLiquidChrome();
    initFluidLab();
  }

  init();
})();
