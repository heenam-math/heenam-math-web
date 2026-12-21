import { NavLink } from 'react-router'
import { cn } from './cn'

const STUDENT_TAB_ITEMS = [
  { key: 'home', label: '홈' },
  { key: 'homework', label: '과제검사' },
  { key: 'makeup', label: '보강영상·자료' },
  { key: 'library', label: '학습자료실' },
  { key: 'scores', label: '내 성적' },
] as const

export type StudentTabKey = (typeof STUDENT_TAB_ITEMS)[number]['key']

export type StudentTabsProps = {
  /** 탭별 주소 */
  hrefs: Record<StudentTabKey, string>
  /** '내 성적' 탭은 선생님이 학생 성적 공개를 켰을 때만 보인다 */
  showScores?: boolean
  /** 카카오톡 채널 주소(관리자 외부 링크 설정 값). 없으면 질문하기 탭을 숨긴다 */
  kakaoUrl?: string
  className?: string
}

/** 수강생 화면 헤더 아래 탭. 선택된 탭이 아래 페이지 바탕(surface-muted)과 이어진다. */
export function StudentTabs({ hrefs, showScores = false, kakaoUrl, className }: StudentTabsProps) {
  const items = STUDENT_TAB_ITEMS.filter((item) => item.key !== 'scores' || showScores)

  return (
    <nav aria-label="수강생 메뉴" className={cn('flex flex-wrap gap-1 bg-teal-800 px-6 text-body', className)}>
      {items.map((item) => (
        <NavLink
          key={item.key}
          to={hrefs[item.key]}
          // 홈(/student)은 하위 주소에서 선택되지 않도록 정확히 일치할 때만
          end={item.key === 'home'}
          className={({ isActive }) =>
            cn(
              'px-[18px] py-3 no-underline',
              isActive ? 'bg-surface-muted text-teal-800 font-bold rounded-t-[10px]' : 'text-surface',
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
      {kakaoUrl && (
        <a
          href={kakaoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-[18px] py-3 font-bold text-gold-500 no-underline"
        >
          질문하기 (카카오톡) <span aria-hidden="true">↗</span>
          <span className="sr-only">(새 창)</span>
        </a>
      )}
    </nav>
  )
}
