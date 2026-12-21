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
  /** 지금 화면. 메뉴에 없는 화면(학생 상세, 학생 1명에게 문자)은 'students' */
  current: AdminNavKey
  /** 메뉴별 이동 주소. 라우팅이 정해지면 채운다 */
  hrefs?: Partial<Record<AdminNavKey | 'home', string>>
  className?: string
}

/** 관리자 화면 왼쪽 메뉴(220px). 휴대폰 너비에서는 본문 위로 올라가 쌓인다. */
export function AdminSideNav({ current, hrefs = {}, className }: AdminSideNavProps) {
  return (
    <nav
      aria-label="관리자 메뉴"
      className={cn('flex w-full flex-col gap-1 bg-teal-800 text-surface px-4 py-7 md:w-[220px] md:shrink-0', className)}
    >
      <a href={hrefs.home ?? '#'} className="px-3 pb-1 text-[18px] font-black text-gold-500 no-underline">
        최희남 수학연구소
      </a>
      <span className="px-3 pb-5 text-[12px] text-teal-400">관리자</span>
      {ADMIN_NAV_ITEMS.map((item) => {
        const selected = item.key === current
        return (
          <a
            key={item.key}
            href={hrefs[item.key] ?? '#'}
            aria-current={selected ? 'page' : undefined}
            className={cn(
              'p-3 rounded-md text-body no-underline',
              selected ? 'bg-gold-500 text-teal-800 font-bold' : 'text-surface',
            )}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
