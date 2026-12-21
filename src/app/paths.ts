/** 화면 주소. 링크를 걸 때는 문자열을 직접 쓰지 말고 여기 값을 쓴다. */
export const paths = {
  // 공개
  home: '/',
  login: '/login',
  signup: '/signup',
  passwordReset: '/password-reset',
  privacy: '/privacy',

  // 수강생
  student: {
    home: '/student',
    homework: '/student/homework',
    makeup: '/student/makeup',
    library: '/student/library',
    scores: '/student/scores',
  },

  // 관리자
  admin: {
    root: '/admin',
    students: '/admin/students',
    studentNew: '/admin/students/new',
    student: (studentId: string) => `/admin/students/${studentId}`,
    studentSms: (studentId: string) => `/admin/students/${studentId}/sms`,
    classes: '/admin/classes',
    scores: '/admin/scores',
    exam: (examId: string) => `/admin/scores/${examId}`,
    homework: '/admin/homework',
    sms: '/admin/sms',
    smsTemplates: '/admin/sms/templates',
    smsHistory: '/admin/sms/history',
    materials: '/admin/materials',
    settings: '/admin/settings',
  },
} as const
