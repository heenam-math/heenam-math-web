import { Outlet } from 'react-router'
import { AdminSideNav } from '../../components'
import { paths } from '../paths'

/** 관리자 화면: 왼쪽 AdminSideNav(220px) + 본문. 휴대폰 너비에서는 메뉴가 위로 쌓인다. */
export function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted md:flex-row">
      <AdminSideNav
        hrefs={{
          home: paths.home,
          students: paths.admin.students,
          classes: paths.admin.classes,
          scores: paths.admin.scores,
          homework: paths.admin.homework,
          bulkSms: paths.admin.sms,
          materials: paths.admin.materials,
          settings: paths.admin.settings,
        }}
      />
      <main className="min-w-0 flex-1 px-10 py-8">
        <Outlet />
      </main>
    </div>
  )
}
