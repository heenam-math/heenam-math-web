import { Link, NavLink } from 'react-router'
import { cn } from './cn'

/** 메뉴 순서는 디자인 시스템에서 정한 그대로 지킨다. */
const ADMIN_NAV_ITEMS = [
  { key: 'students', label: '학생 관리' },
  { key: 'classes', label: '반 관리' },
  { key: 'scores', label: '성적 입력' },
  { key: 'homework', label: '과제검사' },
  { key: 'bulkSms', label: '일괄 문자 보내기' },
  { key: 'materials', label: '자료·영상' },
  { key: 'settings', label: '사이트 설정' },
] as const

export type AdminNavKey = (typeof ADMIN_NAV_ITEMS)[number]['key']

export type AdminSideNavProps = {
  /** 메뉴별 주소와 로고 링크(home) 주소 */
  hrefs: Record<AdminNavKey | 'home', string>
  className?: string
}

/**
 * 관리자 화면 왼쪽 메뉴(220px). 휴대폰 너비에서는 본문 위로 올라가 쌓인다.
 * 지금 주소가 메뉴 주소로 시작하면 선택 상태가 된다.
 * (학생 상세·학생 1명에게 문자는 /admin/students/... 라서 '학생 관리'가 선택된다)
 */
export function AdminSideNav({ hrefs, className }: AdminSideNavProps) {
  return (
    <nav
      aria-label="관리자 메뉴"
      className={cn('flex w-full flex-col gap-1 bg-teal-800 text-surface px-4 py-7 md:w-[220px] md:shrink-0', className)}
    >
      <Link to={hrefs.home} className="px-3 pb-1 text-[18px] font-black text-gold-500 no-underline">
        최희남 수학연구소
      </Link>
      <span className="px-3 pb-5 text-[12px] text-teal-400">관리자</span>
      {ADMIN_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.key}
          to={hrefs[item.key]}
          className={({ isActive }) =>
            cn('p-3 rounded-md text-body no-underline', isActive ? 'bg-gold-500 text-teal-800 font-bold' : 'text-surface')
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
