import { PageIntro } from '@/components/site/PageIntro'
import Link from 'next/link'
import { getPage } from '@/lib/content'
import { createPageMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'
export const metadata = createPageMetadata({
  title: 'О компании',
  description: 'ООО «ГЕРА»: складской и контейнерный терминалы, автомобильные грузоперевозки и стивидорные работы.',
  path: '/about',
})

export default async function AboutPage() {
  const page = await getPage('about')
  const updatedPage = page.heroTitle === 'Три направления логистики.'
    ? { ...page, heroTitle: 'Терминалы, перевозки и портовые работы.', intro: 'Складской и контейнерный терминалы, автомобильные грузоперевозки на собственных седельных тягачах и стивидорные работы.' }
    : page
  return (
    <main className="site-page inner-page">
      <PageIntro page={updatedPage} action={false} />
      <section className="about-manifesto"><span className="about-manifesto__number">01—04</span><h2>Разделяем объекты и показываем только проверенные сведения.</h2><p>Складской терминал, контейнерный терминал, автоперевозки и стивидорные работы — самостоятельные направления. Параметры объектов, маршруты и характеристики техники публикуются из админ-панели после проверки ответственным сотрудником.</p><div className="about-links"><Link href="/terminals/warehouse">Складской терминал ↗</Link><Link href="/terminals/container">Контейнерный терминал ↗</Link><Link href="/transport">Автоперевозки ↗</Link><Link href="/stevedoring">Стивидорные работы ↗</Link></div></section>
      <section className="about-principles"><article><span>01 / ТОЧНОСТЬ</span><h3>Не переносим данные между объектами.</h3><p>У каждого терминала собственные адрес, параметры, режим и фотографии.</p></article><article><span>02 / ОБНОВЛЕНИЕ</span><h3>Изменяемые сведения ведутся в админке.</h3><p>Площадь, тарифы, график и маршруты не вшиваются в исходный код.</p></article><article><span>03 / ЗАПРОС</span><h3>Условия подтверждаются до расчёта.</h3><p>Стоимость и сроки не обещаются, пока не известны параметры задачи.</p></article></section>
    </main>
  )
}
