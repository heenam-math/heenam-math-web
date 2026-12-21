import { siteLinks } from '../settings/siteLinks'
import { BooksSection } from './components/BooksSection'
import { CurriculumSection } from './components/CurriculumSection'
import { ExternalLinksSection } from './components/ExternalLinksSection'
import { FeaturesSection } from './components/FeaturesSection'
import { HeroSection } from './components/HeroSection'
import { HomeFooter } from './components/HomeFooter'
import { HomeHeader } from './components/HomeHeader'
import { MobileConsultButton } from './components/MobileConsultButton'
import { SalonSection } from './components/SalonSection'
import { TeacherSection } from './components/TeacherSection'

/** 공개 메인 화면 (PUB-01~07, 09) */
export function HomePage() {
  return (
    // 모바일 하단 고정 버튼이 푸터를 가리지 않도록 아래 여백
    <div className={siteLinks.kakaoChannel ? 'pb-[72px] md:pb-0' : undefined}>
      <HomeHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TeacherSection />
        <CurriculumSection />
        <SalonSection />
        <BooksSection />
        <ExternalLinksSection />
      </main>
      <HomeFooter />
      <MobileConsultButton />
    </div>
  )
}
