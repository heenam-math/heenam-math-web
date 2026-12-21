import { Link, Outlet, useLocation } from 'react-router'
import { paths } from '../paths'

/** 로그인·회원가입·비밀번호 찾기 화면: 청록 헤더 + 가운데 본문. */
export function AuthLayout() {
  const { pathname } = useLocation()
  // 와이어프레임: 로그인 화면은 '홈으로', 그 외(회원가입 등)는 '로그인'
  const sideLink = pathname === paths.login ? { to: paths.home, label: '홈으로' } : { to: paths.login, label: '로그인' }

  return (
    <div className="min-h-screen bg-surface-muted">
      <header className="bg-teal-800">
        <div className="mx-auto flex max-w-content items-center justify-between px-10 py-4">
          <Link to={paths.home} className="text-[20px] font-black text-gold-500 no-underline">
            최희남 수학연구소
          </Link>
          <Link to={sideLink.to} className="text-[14px] text-surface no-underline">
            {sideLink.label}
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
