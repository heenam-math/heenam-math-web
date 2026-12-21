import { Link, Outlet } from 'react-router'
import { StudentTabs } from '../../components'
import { siteLinks } from '../../features/settings/siteLinks'
import { paths } from '../paths'

/** 수강생 화면: 청록 헤더 + StudentTabs, 바탕은 surface-muted. */
export function StudentLayout() {
  return (
    <div className="min-h-screen bg-surface-muted">
      <header className="bg-teal-800 text-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 px-10 pt-5 pb-3">
          <Link to={paths.home} className="text-[20px] font-black text-gold-500 no-underline">
            최희남 수학연구소 <span className="text-[14px] font-medium text-surface">수강생전용</span>
          </Link>
          <div className="flex items-center gap-4 text-[14px]">
            {/* TODO(로그인 기능): 로그인한 학생 이름·반으로 바꾸고, 로그아웃은 세션을 끊는 버튼으로 */}
            <span>[학생명] 학생 · [반 이름]</span>
            <Link to={paths.login} className="text-teal-200">
              로그아웃
            </Link>
          </div>
        </div>
        {/* TODO(사이트 설정): 학생 성적 공개 여부(showScores)를 설정 값으로 연결 */}
        <StudentTabs
          className="px-10"
          kakaoUrl={siteLinks.kakaoChannel || undefined}
          hrefs={{
            home: paths.student.home,
            homework: paths.student.homework,
            makeup: paths.student.makeup,
            library: paths.student.library,
            scores: paths.student.scores,
          }}
        />
      </header>
      <main className="mx-auto max-w-content px-10 py-10">
        <Outlet />
      </main>
    </div>
  )
}
