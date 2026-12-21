import { Link, Outlet, useLocation } from 'react-router'
import { SiteHeader } from '../../components'
import { paths } from '../paths'

/** 로그인·회원가입·비밀번호 찾기 화면: 메인과 같은 청록 헤더 + 가운데 본문. */
export function AuthLayout() {
  const { pathname } = useLocation()
  // 와이어프레임: 로그인 화면은 '홈으로', 그 외(회원가입 등)는 '로그인'
  const sideLink = pathname === paths.login ? { to: paths.home, label: '홈으로' } : { to: paths.login, label: '로그인' }

  return (
    <div className="min-h-screen bg-surface-muted">
      <SiteHeader brandHref={paths.home}>
        <Link to={sideLink.to} className="ml-auto text-[14px] text-surface no-underline">
          {sideLink.label}
        </Link>
      </SiteHeader>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
