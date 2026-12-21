import { Link } from 'react-router'
import { paths } from '../../../app/paths'
import { ExternalLink } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'

const sectionLinks = [
  { href: '#teacher', label: '강사소개' },
  { href: '#curriculum', label: '커리큘럼' },
  { href: '#salon', label: '관리프로그램' },
  { href: '#books', label: '교재소개' },
]

const externalLinks = [
  { href: siteLinks.courses, label: '강좌' },
  { href: siteLinks.reviews, label: '후기' },
  { href: siteLinks.qna, label: '질답' },
].filter((link) => link.href)

/** 메인 화면 헤더: 로고 · 섹션 메뉴 · 외부 링크(PUB-07) · 상담문의 · 수강생 로그인 */
export function HomeHeader() {
  return (
    <header className="bg-teal-800 text-surface">
      <div className="mx-auto flex max-w-content flex-wrap items-center gap-x-8 gap-y-4 px-5 py-4 sm:px-10">
        <a href="#top" className="text-[20px] font-black tracking-[-0.02em] text-gold-500 no-underline">
          최희남 수학연구소
        </a>
        <nav aria-label="주요 메뉴" className="flex flex-[1_1_480px] flex-wrap gap-x-[22px] gap-y-1 text-body">
          {sectionLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-surface no-underline">
              {link.label}
            </a>
          ))}
          {externalLinks.map((link) => (
            <ExternalLink key={link.label} href={link.href} className="text-teal-200 no-underline">
              {link.label}
            </ExternalLink>
          ))}
        </nav>
        <div className="flex flex-wrap gap-2">
          {siteLinks.kakaoChannel && (
            <ExternalLink
              href={siteLinks.kakaoChannel}
              showArrow={false}
              className="rounded-pill border border-gold-500 px-[18px] py-2.5 text-[14px] font-medium text-gold-500 no-underline"
            >
              상담문의
            </ExternalLink>
          )}
          <Link
            to={paths.login}
            className="rounded-pill bg-gold-500 px-[18px] py-2.5 text-[14px] font-bold text-teal-800 no-underline"
          >
            수강생 로그인
          </Link>
        </div>
      </div>
    </header>
  )
}
