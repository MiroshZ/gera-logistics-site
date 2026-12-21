import Link from 'next/link'
import { LeadForm } from '@/components/site/LeadForm'
import { getPage } from '@/lib/content'
import { createPageMetadata } from '@/lib/seo'

// Images are pre-sized at build time so visitors do not wait for server-side resizing.
/* eslint-disable @next/next/no-img-element */

export const dynamic = 'force-dynamic'
export const metadata = createPageMetadata({
  title: 'Стивидорные и погрузочно-разгрузочные работы',
  description: 'ООО «ГЕРА» организует погрузку, выгрузку и перевалку грузов на складских и других грузовых площадках в различных регионах России.',
  path: '/stevedoring',
})

const operations = [
  { number: '01', title: 'Погрузка и выгрузка', description: 'Организация погрузочно-разгрузочных работ.' },
  { number: '02', title: 'Перевалка грузов', description: 'Контроль сроков и объемов перевалки.' },
  { number: '03', title: 'Работа с транспортом', description: 'Координация автомобильного и железнодорожного транспорта.' },
  { number: '04', title: 'Контроль выполнения', description: 'Контроль качества, безопасности и сохранности груза.' },
]

const workPhotos = [
  { src: '/images/stevedoring/worksite-cranes.webp', alt: 'Грузоподъёмная техника и рабочая площадка', caption: 'Работа грузоподъёмной техники', className: 'work-gallery__item--wide' },
  { src: '/images/stevedoring/lift-tracked-machine.webp', alt: 'Подъём гусеничной техники на стропах', caption: 'Подъём гусеничной техники', className: 'work-gallery__item--portrait' },
  { src: '/images/stevedoring/pipe-cargo.webp', alt: 'Партия крупногабаритных труб', caption: 'Обработка трубной продукции', className: '' },
  { src: '/images/stevedoring/crew-rigging.webp', alt: 'Рабочие готовят подъёмную конструкцию', caption: 'Подготовка подъёмной конструкции', className: '' },
  { src: '/images/stevedoring/lift-teal-machine.webp', alt: 'Подъём специальной техники', caption: 'Подъём специальной техники', className: '' },
  { src: '/images/stevedoring/cargo-hold-equipment.webp', alt: 'Специальная техника и трубная продукция в грузовом отсеке', caption: 'Размещение техники и груза', className: '' },
  { src: '/images/stevedoring/lift-yellow-machine-refined.webp', alt: 'Подъём крупногабаритной техники', caption: 'Подъём крупногабаритной техники', className: '' },
]

const photoWidths: Record<string, number[]> = {
  'worksite-cranes': [480, 960, 1024],
  'lift-tracked-machine': [480, 719],
  'pipe-cargo': [480, 960, 1280],
  'crew-rigging': [480, 960, 1600],
  'lift-teal-machine': [480, 960, 1032],
  'cargo-hold-equipment': [480, 960, 1600],
  'lift-yellow-machine-refined': [480, 960, 1600],
}

function optimizedPhoto(src: string) {
  const name = src.split('/').pop()!.replace(/\.webp$/, '')
  const widths = photoWidths[name]
  return {
    src: `/images/stevedoring/optimized/${name}-${widths[widths.length - 1]}.webp`,
    srcSet: widths.map((width) => `/images/stevedoring/optimized/${name}-${width}.webp ${width}w`).join(', '),
  }
}

function WorkPhoto({ photo, index }: { photo: (typeof workPhotos)[number]; index: number }) {
  return (
    <figure className={`work-gallery__item ${photo.className}`}>
      <a href={optimizedPhoto(photo.src).src} target="_blank" rel="noopener noreferrer" aria-label={`Открыть фотографию: ${photo.caption}`}>
        <img {...optimizedPhoto(photo.src)} alt={photo.alt} sizes="(max-width: 640px) 100vw, (max-width: 880px) 50vw, 45vw" loading="eager" fetchPriority="low" decoding="async" />
      </a>
      <figcaption><span>{photo.caption}</span><span>{String(index + 1).padStart(2, '0')} / {String(workPhotos.length).padStart(2, '0')}</span></figcaption>
    </figure>
  )
}

export default async function StevedoringPage() {
  const page = await getPage('stevedoring')

  return (
    <main className="site-page inner-page stevedoring-page">
      <section className="stevedoring-hero">
        <div className="stevedoring-hero__copy">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__dot" />{page.eyebrow}</p>
          <h1>{page.heroTitle || page.title}</h1>
          {page.intro ? <p className="stevedoring-hero__lead">{page.intro}</p> : null}
          <a className="button button--accent" href="#request">Обсудить задачу <span aria-hidden="true">↗</span></a>
          <span className="stevedoring-hero__index">04 / НАПРАВЛЕНИЕ</span>
        </div>
        <div className="stevedoring-hero__visual">
          <img {...optimizedPhoto('/images/stevedoring/lift-yellow-machine-refined.webp')} alt="Подъём крупногабаритной техники во время грузовых работ" sizes="(max-width: 880px) 100vw, 53vw" loading="eager" fetchPriority="high" decoding="async" />
          <span className="stevedoring-hero__visual-label">ФОТО / РЕАЛЬНЫЕ РАБОТЫ</span>
          <span className="stevedoring-hero__visual-footer">ООО «ГЕРА» / ГРУЗОВАЯ ОБРАБОТКА</span>
        </div>
      </section>

      <section className="stevedoring-operations section">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow__dot" />НАШИ УСЛУГИ</p><h2>Грузовые работы<br />под вашу задачу.</h2></div>
        </div>
        <div className="stevedoring-operations__grid">
          {operations.map((operation) => (
            <article key={operation.number}>
              <span>{operation.number} / ОПЕРАЦИЯ</span>
              <h3>{operation.title}</h3>
              <p>{operation.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work-gallery section" id="work-gallery">
        <div className="section-heading section-heading--split">
          <div><p className="eyebrow"><span className="eyebrow__dot" />РЕАЛЬНЫЕ РАБОТЫ</p><h2>Наши работы.<br />На фотографиях.</h2></div>
          <p>Подъём техники, обработка крупногабаритных грузов и подготовка к выполнению операций.</p>
        </div>
        <div className="work-gallery__grid">
          {workPhotos.slice(0, 4).map((photo, index) => <WorkPhoto key={photo.src} photo={photo} index={index} />)}
        </div>
        <details className="work-gallery__more">
          <summary>Смотреть все фотографии <span aria-hidden="true">↗</span></summary>
          <div className="work-gallery__grid work-gallery__grid--more">
            {workPhotos.slice(4).map((photo, index) => <WorkPhoto key={photo.src} photo={photo} index={index + 4} />)}
          </div>
        </details>
      </section>

      <section className="stevedoring-assets">
        <div className="stevedoring-assets__intro">
          <p className="eyebrow"><span className="eyebrow__dot" />ВОЗМОЖНОСТИ КОМПАНИИ</p>
          <h2>Собственные склады и автопарк.</h2>
          <p>Собственные склады, автопарк и профессиональный опыт позволяют эффективно решать логистические задачи различной сложности.</p>
        </div>
        <div className="stevedoring-assets__links">
          <Link href="/terminals/warehouse"><span>01 / ХРАНЕНИЕ</span><strong>Складской терминал</strong><span aria-hidden="true">↗</span></Link>
          <Link href="/fleet"><span>02 / ПЕРЕВОЗКИ</span><strong>Собственный автопарк</strong><span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="stevedoring-next">
        <p className="eyebrow"><span className="eyebrow__dot" />СЛЕДУЮЩИЙ ШАГ</p>
        <h2>Расскажите о вашей задаче — подготовим оптимальное предложение и обеспечим надежную организацию грузовых работ.</h2>
        <a className="inline-link" href="#request">Перейти к заявке <span aria-hidden="true">→</span></a>
      </section>
      <LeadForm defaultServices={['stevedoring']} sourcePage="/stevedoring" />
    </main>
  )
}
