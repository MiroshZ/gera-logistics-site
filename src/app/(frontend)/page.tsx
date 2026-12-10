import { HomePage } from '@/components/site/HomePage'
import { SiteLayout } from '@/components/site/SiteLayout'
import { createPageMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'
export const metadata = createPageMetadata({
  title: 'Терминалы, автоперевозки и стивидорные работы',
  description: 'ООО «ГЕРА»: складской и контейнерный терминалы, автомобильные грузоперевозки и стивидорные работы. Условия уточняются по задаче.',
  path: '/',
})

export default function RootPage() {
  return <SiteLayout><HomePage /></SiteLayout>
}
