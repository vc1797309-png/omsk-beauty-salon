import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Camera, Scissors, Sparkles, Flower2, MessageCircle, MoveUpRight } from 'lucide-react';

const WHATSAPP_URL = `https://wa.me/79955152981?text=${encodeURIComponent('Здравствуйте! Посмотрел(а) концепт сайта салона красоты в портфолио. Хочу обсудить этот концепт или похожий сайт.')}`;

const services = [
  { number: '01', title: 'Волосы', detail: 'Стрижки · окрашивание · укладки', icon: Scissors, tone: 'service-lilac' },
  { number: '02', title: 'Ногти', detail: 'Маникюр · педикюр · уход', icon: Sparkles, tone: 'service-rose' },
  { number: '03', title: 'Брови и ресницы', detail: 'Коррекция · оформление · уход', icon: Flower2, tone: 'service-sand' },
];

const specialists = [
  { role: 'Специалист по волосам', focus: 'Стрижки и окрашивание', label: 'Кадр специалиста' },
  { role: 'Специалист по ногтям', focus: 'Маникюр и педикюр', label: 'Кадр специалиста' },
  { role: 'Специалист по бровям и ресницам', focus: 'Оформление и уход', label: 'Кадр специалиста' },
];

function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`image-placeholder flex items-center justify-center ${className}`} role="img" aria-label={`Заглушка изображения: ${label}`}>
      <div className="relative z-[1] flex flex-col items-center gap-3 px-4 text-center">
        <Camera aria-hidden="true" className="h-7 w-7" />
        <span className="eyebrow text-[10px]">Кадр для съёмки</span>
        <span className="max-w-[220px] text-xs leading-5">{label}</span>
      </div>
    </div>
  );
}

function GalleryConceptImage({
  category,
  alt,
  className = '',
}: {
  category: 'hair' | 'nails' | 'brows';
  alt: string;
  className?: string;
}) {
  const imageBase = `${import.meta.env.BASE_URL}images/salon-gallery-${category}`;
  const srcSet = [480, 768]
    .map((width) => `${imageBase}-${width}.webp ${width}w`)
    .join(', ');

  return (
    <figure className={`gallery-photo ${className}`}>
      <img
        className="gallery-photo-image"
        src={`${imageBase}-768.webp`}
        srcSet={srcSet}
        sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 28vw"
        alt={alt}
        width="768"
        height="768"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="gallery-photo-caption">Сгенерированный образ · не работа клиента</figcaption>
    </figure>
  );
}

function ConceptLink({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`salon-button inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#493142] px-6 text-sm font-medium text-[#faf7f0] hover:bg-[#604355] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493142] ${compact ? 'w-full sm:w-auto' : ''}`}
      aria-label="Написать Владиславу в WhatsApp и обсудить концепт сайта"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      Обсудить сайт с разработчиком
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function App() {
  const [selectedDirection, setSelectedDirection] = useState(0);

  const selectDirection = (index: number, moveFocus = false) => {
    const nextIndex = (index + services.length) % services.length;
    setSelectedDirection(nextIndex);
    if (moveFocus) {
      document.getElementById(`direction-choice-${nextIndex}`)?.focus();
    }
  };

  return (
    <div id="top" className="min-h-[100dvh] overflow-hidden bg-[#f7f4ec] text-[#342638]">
      <div className="border-b border-[#ded8ce] bg-[#eee9df] px-4 py-2.5 text-center">
        <p className="eyebrow text-[9px] text-[#5d4c5d] sm:text-[10px]">Демонстрационный концепт для портфолио · не действующий салон</p>
      </div>

      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-16" data-testid="header-site">
        <a href="#top" className="salon-link flex items-center gap-3" aria-label="В начало страницы">
          <span className="font-editorial text-[21px] italic leading-none">atelier</span>
          <span className="h-7 w-px bg-[#b7a5af]" aria-hidden="true" />
          <span className="eyebrow text-[9px] text-[#766c75]">концепт · Омск</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Основная навигация">
          <a className="salon-link hover:text-[#7f5d72]" href="#services">Направления</a>
          <a className="salon-link hover:text-[#7f5d72]" href="#specialists">Специалисты</a>
          <a className="salon-link hover:text-[#7f5d72]" href="#works">Работы</a>
          <a className="salon-link hover:text-[#7f5d72]" href="#process">Как устроен сайт</a>
        </nav>
        <a href="#contact" className="salon-link inline-flex min-h-11 items-center border-b border-[#493142] px-1 text-xs font-medium sm:text-sm">
          Связаться <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      <nav className="flex gap-5 overflow-x-auto border-y border-[#e1dbd1] px-5 py-3 text-xs md:hidden sm:px-8" aria-label="Навигация по разделам">
        <a className="salon-link whitespace-nowrap" href="#services">Направления</a>
        <a className="salon-link whitespace-nowrap" href="#specialists">Специалисты</a>
        <a className="salon-link whitespace-nowrap" href="#works">Работы</a>
        <a className="salon-link whitespace-nowrap" href="#process">Сценарий</a>
      </nav>

      <main>
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-20 pt-9 sm:px-8 md:grid-cols-[.9fr_1.1fr] md:gap-16 md:pb-28 md:pt-14 lg:px-16" aria-labelledby="hero-title">
        <div className="reveal order-1">
          <p className="eyebrow mb-6 flex items-center gap-3 text-[#755a70]"><span className="h-px w-8 bg-[#9a7e91]" />Концепт сайта салона красоты · Омск</p>
          <h1 id="hero-title" className="font-editorial max-w-[660px] text-[clamp(3.4rem,7vw,6.5rem)] leading-[.98] tracking-[-.055em]">
            Красота<br />в своём <i className="font-normal text-[#76566d]">ритме.</i>
          </h1>
          <p className="mt-7 max-w-[440px] text-base leading-7 text-[#625966] sm:text-lg sm:leading-8">
            Концепция сайта, где легко рассмотреть направления, увидеть пространство и познакомиться с командой — без громких обещаний.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a href="#services" className="salon-button inline-flex min-h-[54px] items-center justify-center gap-3 border border-[#493142]/30 px-6 text-sm font-medium hover:border-[#493142] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493142]">
              Смотреть концепт <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <span className="max-w-[190px] text-xs leading-5 text-[#6c606d]">Материалы-заглушки ждут реальные фото и данные</span>
          </div>
          <p className="eyebrow mt-11 text-[9px] text-[#6b606c]">Направления · специалисты · портфолио</p>
        </div>
        <div className="reveal reveal-delay-1 order-2 md:order-2">
          <div className="relative ml-auto w-full max-w-[650px]">
            <div className="absolute -right-3 -top-3 h-full w-full border border-[#b7a5af] sm:-right-5 sm:-top-5" aria-hidden="true" />
            <div className="relative aspect-[.92/1] min-h-[340px] w-full overflow-hidden border border-[#ded8ce] sm:aspect-[1.12/1]">
              <img
                src={`${import.meta.env.BASE_URL}images/beauty-salon-concept-interior.jpg`}
                alt="Сгенерированное изображение интерьера вымышленного салона красоты"
                className="h-full w-full object-cover object-center"
                width="1024"
                height="1024"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <span className="absolute left-3 top-3 max-w-[220px] bg-[#f7f4ec]/95 px-3 py-2 text-[10px] leading-4 text-[#4f4250]">
                Сгенерированное изображение · не фото реального салона
              </span>
            </div>
            <div className="absolute -bottom-5 left-4 max-w-[210px] bg-[#f7f4ec] px-4 py-3 sm:bottom-5 sm:-left-8 sm:px-6">
              <span className="eyebrow text-[9px] text-[#6b606c]">Сайт-концепт</span>
              <p className="font-editorial mt-1 text-lg italic">Образ, а не адрес</p>
            </div>
              <span className="absolute right-3 top-4 bg-[#f7f4ec]/95 px-3 py-1.5 font-mono text-[10px] tracking-widest text-[#493142]">№ 01 / 03</span>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-[#e1dbd1] bg-[#f0ece3] px-5 py-20 sm:px-8 md:py-24 lg:px-16" aria-labelledby="services-title">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-[1fr_.6fr] md:items-end">
            <div>
              <p className="eyebrow mb-4 text-[#755a70]">01 — Направления</p>
              <h2 id="services-title" className="font-editorial text-4xl leading-tight tracking-[-.04em] sm:text-5xl">Сначала — то, что вам близко</h2>
            </div>
            <p className="max-w-[380px] text-sm leading-6 text-[#6e6470]">Три примерных раздела показывают, как можно представить услуги. Состав и условия здесь демонстрационные.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {services.map(({ number, title, detail, icon: Icon, tone }) => (
              <article key={number} className={`min-h-[235px] border border-[#ded8ce] p-5 sm:min-h-[260px] sm:p-7 ${tone}`}>
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs tracking-widest text-[#6d596a]">{number}</span>
                  <Icon className="h-5 w-5 text-[#755a70]" strokeWidth={1.4} aria-hidden="true" />
                </div>
                <h3 className="font-editorial mt-12 text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#695f6a]">{detail}</p>
                <p className="eyebrow mt-6 text-[9px] text-[#6b5f6b]">Пример раздела · без прайса</p>
                <a
                  href="#works"
                  onClick={() => selectDirection(Number(number) - 1)}
                  className="salon-link mt-5 inline-flex min-h-10 items-center gap-2 border-b border-[#493142]/35 text-xs font-medium text-[#493142] hover:border-[#493142] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493142]"
                  aria-label={`Перейти к демонстрационному примеру направления «${title}»`}
                >
                  К примеру <MoveUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="specialists" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-16" aria-labelledby="specialists-title">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 text-[#755a70]">02 — Команда</p>
            <h2 id="specialists-title" className="font-editorial max-w-[700px] text-4xl leading-tight tracking-[-.04em] sm:text-5xl">Знакомство — через работу и детали</h2>
          </div>
          <p className="max-w-[330px] text-sm leading-6 text-[#6e6470]">Нейтральные роли вместо вымышленных имён и биографий. Здесь появятся подтверждённые профили команды.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialists.map((person, index) => (
            <article key={person.role} className="min-w-0">
              <PhotoPlaceholder label={`${person.label} ${String(index + 1).padStart(2, '0')}`} className="aspect-[.92/1] w-full sm:aspect-[.84/1]" />
              <div className="mt-5 border-t border-[#dcd5cc] pt-4">
                <p className="eyebrow text-[9px] text-[#6b606c]">Роль в концепте · {String(index + 1).padStart(2, '0')}</p>
                <h3 className="font-editorial mt-2 text-2xl leading-snug">{person.role}</h3>
                <p className="mt-2 text-sm text-[#6e6470]">{person.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="works" className="bg-[#493142] px-5 py-20 text-[#f7f4ec] sm:px-8 md:py-24 lg:px-16" aria-labelledby="works-title">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="eyebrow mb-4 text-[#d8c2ce]">03 — Визуальный дневник</p>
              <h2 id="works-title" className="font-editorial text-4xl leading-tight tracking-[-.04em] sm:text-5xl">Примеры работ</h2>
            </div>
            <p className="max-w-[340px] text-sm leading-6 text-[#e1d6de]">Здесь показаны сгенерированные образы направлений. В готовом проекте — только согласованные материалы без придуманных результатов.</p>
          </div>
          <div className="direction-picker mb-7 border-y border-[#806b7c] py-4 sm:mb-9 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div className="mb-3 sm:mb-0">
              <p className="eyebrow text-[9px] text-[#d8c2ce]">Найти пример по направлению</p>
              <p className="mt-1 text-xs text-[#e1d6de]">Выберите категорию — отметим её заглушку</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0" role="radiogroup" aria-label="Выбрать направление демонстрационного примера">
              {services.map(({ number, title }, index) => (
                <button
                  key={number}
                  id={`direction-choice-${index}`}
                  type="button"
                  role="radio"
                  aria-checked={selectedDirection === index}
                  tabIndex={selectedDirection === index ? 0 : -1}
                  aria-controls={`gallery-example-${index}`}
                  onClick={() => selectDirection(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                      event.preventDefault();
                      selectDirection(index + 1, true);
                    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                      event.preventDefault();
                      selectDirection(index - 1, true);
                    } else if (event.key === 'Home') {
                      event.preventDefault();
                      selectDirection(0, true);
                    } else if (event.key === 'End') {
                      event.preventDefault();
                      selectDirection(services.length - 1, true);
                    }
                  }}
                  className={`direction-option min-h-10 shrink-0 border px-4 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f7f4ec] ${selectedDirection === index ? 'is-selected border-[#f0dce7] bg-[#f7f4ec] text-[#493142]' : 'border-[#9b8695] text-[#f7f4ec] hover:bg-[#604355]'}`}
                >
                  <span className="mr-2 font-mono text-[10px] opacity-70">{number}</span>{title}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Выбрано направление: {services[selectedDirection].title}. Подсвечена соответствующая демонстрационная заглушка.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.15fr_.85fr_1fr]">
            <div id="gallery-example-0" className={`gallery-example ${selectedDirection === 0 ? 'is-current' : ''}`} role="group" aria-label="Демонстрационный пример направления волос" aria-current={selectedDirection === 0 ? 'true' : undefined}>
              <GalleryConceptImage category="hair" alt="Сгенерированный предметный образ направления волос: пряди, расчёска и ножницы на светлом фоне" className="aspect-[1.12/1] min-h-[250px]" />
            </div>
            <div id="gallery-example-1" className={`gallery-example ${selectedDirection === 1 ? 'is-current' : ''}`} role="group" aria-label="Демонстрационный пример направления ногтей" aria-current={selectedDirection === 1 ? 'true' : undefined}>
              <GalleryConceptImage category="nails" alt="Сгенерированный предметный образ направления ногтей: палитра покрытий и инструменты для маникюра" className="aspect-[1.12/1] min-h-[250px] lg:mt-12" />
            </div>
            <div id="gallery-example-2" className={`gallery-example ${selectedDirection === 2 ? 'is-current' : ''}`} role="group" aria-label="Демонстрационный пример направления бровей и ресниц" aria-current={selectedDirection === 2 ? 'true' : undefined}>
              <GalleryConceptImage category="brows" alt="Сгенерированный предметный образ бровей и ресниц: щёточки и инструменты на сливовой ткани" className="aspect-[1.12/1] min-h-[250px] sm:col-span-2 lg:col-span-1" />
            </div>
          </div>
          <p className="eyebrow mt-5 text-[9px] text-[#d8c2ce]">Сгенерированные изображения не показывают результаты реальных клиентов</p>
        </div>
      </section>

      <section id="process" className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:px-8 md:grid-cols-[.72fr_1.28fr] md:gap-20 md:py-28 lg:px-16" aria-labelledby="process-title">
        <div>
          <p className="eyebrow mb-4 text-[#755a70]">04 — Сценарий</p>
          <h2 id="process-title" className="font-editorial text-4xl leading-tight tracking-[-.04em] sm:text-5xl">Путь от интереса к знакомству</h2>
          <p className="mt-5 max-w-[360px] text-sm leading-6 text-[#6e6470]">Это пример структуры будущего сайта. Реальный способ связи и детали сервиса добавляются после подтверждения владельцем.</p>
        </div>
        <div className="divide-y divide-[#ded8ce] border-y border-[#ded8ce]">
          {[
            ['01', 'Выбрать направление', 'Сориентироваться по услугам и найти подходящую категорию.'],
            ['02', 'Посмотреть работы и роли', 'Оценить визуальный стиль и узнать, кто занимается направлением.'],
            ['03', 'Уточнить детали напрямую', 'Связаться с салоном по подтверждённому каналу — после запуска проекта.'],
          ].map(([number, title, description]) => (
            <article key={number} className="grid gap-3 py-6 sm:grid-cols-[52px_1fr] sm:gap-5 sm:py-7">
              <span className="font-mono text-xs tracking-widest text-[#6b5668]">{number}</span>
              <div>
                <h3 className="font-editorial text-2xl">{title}</h3>
                <p className="mt-2 max-w-[540px] text-sm leading-6 text-[#6e6470]">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-[#eee9df] px-5 py-16 sm:px-8 md:py-20 lg:px-16" aria-labelledby="contact-title">
        <div className="mx-auto grid max-w-[1280px] gap-9 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow mb-4 text-[#755a70]">05 — Контакт</p>
            <h2 id="contact-title" className="font-editorial max-w-[720px] text-4xl leading-tight tracking-[-.04em] sm:text-5xl">Нужен похожий сайт?</h2>
            <p className="mt-5 max-w-[580px] text-base leading-7 text-[#625966]">Напишите Владиславу, чтобы обсудить этот концепт для портфолио или задачу для вашего проекта.</p>
          </div>
          <ConceptLink compact />
        </div>
        <p className="mx-auto mt-10 max-w-[1280px] border-t border-[#d9d1c8] pt-5 text-xs leading-5 text-[#6a5e6b]">Демонстрационная работа. Салон, команда, услуги, условия и контакты салона не являются реальными данными.</p>
      </section>
      </main>

      <footer className="px-5 py-6 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-editorial text-lg italic">atelier <span className="font-sans not-italic text-xs text-[#6b606c]">— концепция для портфолио Владислава</span></p>
          <a href="#top" className="salon-link inline-flex min-h-11 items-center gap-2 text-sm text-[#665b68] hover:text-[#493142]">К началу <MoveUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
