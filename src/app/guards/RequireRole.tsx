import { Outlet } from 'react-router'

export type Role = 'STUDENT' | 'ADMIN'

type RequireRoleProps = {
  role: Role
}

/**
 * 로그인한 계정의 역할(role)이 맞을 때만 하위 화면을 보여준다.
 *
 * TODO(로그인 기능): 지금은 자리만 잡아 두고 모두 통과시킨다.
 * 로그인 API가 생기면 세션을 확인해서
 *  - 로그인 안 함 → /login 으로 보낸다
 *  - 역할이 다름 → 그 계정의 홈(학생 /student, 관리자 /admin)으로 보낸다
 * 화면 가드는 편의용이고, 실제 권한 확인은 서버가 API마다 한다(명세 7장).
 */
export function RequireRole({ role }: RequireRoleProps) {
  void role
  return <Outlet />
}
