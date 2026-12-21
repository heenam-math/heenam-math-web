import type { ReactNode } from 'react'
import { Link } from 'react-router'

type SiteHeaderProps = {
  /** 로고 링크. '#'로 시작하면 같은 페이지 안 이동 */
  brandHref: string
  /** 로고 오른쪽 내용(메뉴·버튼) */
  children?: ReactNode
}

const brandClass = 'text-[20px] font-black tracking-[-0.02em] text-gold-500 no-underline'

/**
 * 공개 화면(메인·로그인·회원가입 등)이 함께 쓰는 청록 헤더.
 * 화면이 바뀌어도 로고 위치·헤더 높이가 같도록 틀을 공유한다.
 */
export function SiteHeader({ brandHref, children }: SiteHeaderProps) {
  return (
    <header className="bg-teal-800 text-surface">
      <div className="mx-auto flex max-w-content flex-wrap items-center gap-x-8 gap-y-4 px-5 py-4 sm:px-10 md:min-h-[76px]">
        {brandHref.startsWith('#') ? (
          <a href={brandHref} className={brandClass}>
            최희남 수학연구소
          </a>
        ) : (
          <Link to={brandHref} className={brandClass}>
            최희남 수학연구소
          </Link>
        )}
        {children}
      </div>
    </header>
  )
}
