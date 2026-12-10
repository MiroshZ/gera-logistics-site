import Link from 'next/link'
import { LeadForm } from '@/components/site/LeadForm'
import { getPage } from '@/lib/content'
import { createPageMetadata } from '@/lib/seo'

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
        <div className="stevedoring-hero__visual" aria-hidden="true">
          <span className="stevedoring-hero__visual-label">СХЕМА / ГРУЗОВАЯ ОБРАБОТКА</span>
          <svg viewBox="0 0 640 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 400H640M0 426H640M68 400V325H230V400M250 400V345H380V400M396 400V320H553V400" className="port-lines" />
            <path d="M445 398V81H481V398M463 81L276 43L105 91H463M463 81L537 122M288 54V258M276 258H302V275H276V258ZM106 91V105M537 122V399" className="port-lines" />
            <path d="M445 127H481M445 174H481M445 221H481M445 268H481M445 315H481M445 362H481M445 81L481 127M481 81L445 127M445 174L481 221M481 174L445 221M445 268L481 315M481 268L445 315" className="port-structure" />
            <path d="M90 339H204M90 355H204M90 371H204M266 359H364M266 374H364M411 335H536M411 351H536M411 367H536" className="port-detail" />
            <path d="M45 427C97 449 167 449 220 427C277 449 344 449 399 427C463 449 522 449 592 427" className="port-water" />
            <path d="M275 43L105 91M288 54V258" className="port-accent" />
            <circle cx="463" cy="81" r="8" className="port-node" />
          </svg>
          <span className="stevedoring-hero__visual-footer">ООО «ГЕРА» / РЕГИОНЫ РОССИИ</span>
        </div>
      </section>

      <section className="stevedoring-operations section">
        <div className="section-heading section-heading--split">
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
