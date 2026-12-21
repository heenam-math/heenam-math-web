import { createBrowserRouter, Navigate } from 'react-router'
import { NotFoundPage } from '../components'
import { LoginPage } from '../features/auth/LoginPage'
import { PasswordResetPage } from '../features/auth/PasswordResetPage'
import { SignupPage } from '../features/auth/SignupPage'
import { ClassesPage } from '../features/classes/ClassesPage'
import { StudentHomePage } from '../features/dashboard/StudentHomePage'
import { HomePage } from '../features/home/HomePage'
import { HomeworkManagePage } from '../features/homework/HomeworkManagePage'
import { MyHomeworkPage } from '../features/homework/MyHomeworkPage'
import { LibraryPage } from '../features/materials/LibraryPage'
import { MakeupPage } from '../features/materials/MakeupPage'
import { MaterialsManagePage } from '../features/materials/MaterialsManagePage'
import { PrivacyPage } from '../features/policy/PrivacyPage'
import { ExamListPage } from '../features/scores/ExamListPage'
import { ExamScoresPage } from '../features/scores/ExamScoresPage'
import { MyScoresPage } from '../features/scores/MyScoresPage'
import { SiteSettingsPage } from '../features/settings/SiteSettingsPage'
import { BulkSmsPage } from '../features/sms/BulkSmsPage'
import { SmsHistoryPage } from '../features/sms/SmsHistoryPage'
import { SmsTemplatesPage } from '../features/sms/SmsTemplatesPage'
import { StudentSmsPage } from '../features/sms/StudentSmsPage'
import { StudentDetailPage } from '../features/students/StudentDetailPage'
import { StudentListPage } from '../features/students/StudentListPage'
import { StudentNewPage } from '../features/students/StudentNewPage'
import { RequireRole } from './guards/RequireRole'
import { AdminLayout } from './layouts/AdminLayout'
import { AuthLayout } from './layouts/AuthLayout'
import { StudentLayout } from './layouts/StudentLayout'
import { paths } from './paths'

/**
 * 라우트 구조.
 * /login 하나로 학생·관리자 모두 로그인하고, 계정 역할에 따라 /student 또는 /admin 으로 보낸다.
 */
export const router = createBrowserRouter([
  // 공개
  // 메인은 헤더 메뉴가 섹션 이동이라 자체 헤더를 가진다(PUB-01~09)
  { path: paths.home, element: <HomePage /> },
  { path: paths.privacy, element: <PrivacyPage /> },
  {
    element: <AuthLayout />,
    children: [
      { path: paths.login, element: <LoginPage /> },
      { path: paths.signup, element: <SignupPage /> },
      { path: paths.passwordReset, element: <PasswordResetPage /> },
    ],
  },

  // 수강생
  {
    element: <RequireRole role="STUDENT" />,
    children: [
      {
        path: paths.student.home,
        element: <StudentLayout />,
        children: [
          { index: true, element: <StudentHomePage /> },
          { path: 'homework', element: <MyHomeworkPage /> },
          { path: 'makeup', element: <MakeupPage /> },
          { path: 'library', element: <LibraryPage /> },
          { path: 'scores', element: <MyScoresPage /> },
        ],
      },
    ],
  },

  // 관리자
  {
    element: <RequireRole role="ADMIN" />,
    children: [
      {
        path: paths.admin.root,
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to={paths.admin.students} replace /> },
          { path: 'students', element: <StudentListPage /> },
          { path: 'students/new', element: <StudentNewPage /> },
          { path: 'students/:studentId', element: <StudentDetailPage /> },
          { path: 'students/:studentId/sms', element: <StudentSmsPage /> },
          { path: 'classes', element: <ClassesPage /> },
          { path: 'scores', element: <ExamListPage /> },
          { path: 'scores/:examId', element: <ExamScoresPage /> },
          { path: 'homework', element: <HomeworkManagePage /> },
          { path: 'sms', element: <BulkSmsPage /> },
          { path: 'sms/templates', element: <SmsTemplatesPage /> },
          { path: 'sms/history', element: <SmsHistoryPage /> },
          { path: 'materials', element: <MaterialsManagePage /> },
          { path: 'settings', element: <SiteSettingsPage /> },
        ],
      },
    ],
  },

  { path: '*', element: <NotFoundPage /> },
])
