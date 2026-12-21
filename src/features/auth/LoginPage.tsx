import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { paths } from '../../app/paths'
import { Button, ExternalLink, FormField, Input } from '../../components'
import { siteLinks } from '../settings/siteLinks'
import { AuthCard } from './components/AuthCard'

type FieldErrors = { loginId?: string; password?: string }

/**
 * 로그인 (STU-01). 학생·관리자 모두 여기서 로그인하고, 계정 역할에 따라 이동한다.
 * - 아이디 + 비밀번호, 로그인 유지(자동 로그인) 옵션
 */
export function LoginPage() {
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [keepLoggedIn, setKeepLoggedIn] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const loginIdRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FieldErrors = {}
    if (!loginId.trim()) nextErrors.loginId = '아이디를 입력해 주세요.'
    if (!password) nextErrors.password = '비밀번호를 입력해 주세요.'
    setErrors(nextErrors)

    // 첫 번째 오류 칸으로 이동
    if (nextErrors.loginId) return loginIdRef.current?.focus()
    if (nextErrors.password) return passwordRef.current?.focus()

    // TODO(로그인 API): 백엔드가 정해지면 { loginId, password, keepLoggedIn } 을 보내고,
    //  - 성공: 역할에 따라 학생 → paths.student.home, 관리자 → paths.admin.root 로 이동
    //  - 실패: 계정 존재 여부를 드러내지 않는 일반 문구, 5회 실패 시 잠금 안내 (명세 7장)
    void keepLoggedIn
  }

  return (
    <AuthCard
      title="수강생 로그인"
      description="수강생 전용 자료와 과제를 확인하세요"
      footer={
        <p className="m-0">
          비밀번호 찾기는 등록된 휴대폰 번호로 인증해요.
          <br />
          번호가 바뀌었다면{' '}
          {siteLinks.kakaoChannel ? (
            <ExternalLink href={siteLinks.kakaoChannel} className="text-ink-muted">
              선생님께 문의
            </ExternalLink>
          ) : (
            '선생님께 문의해 주세요.'
          )}
        </p>
      }
    >
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
        <FormField label="아이디" error={errors.loginId}>
          <Input
            ref={loginIdRef}
            name="loginId"
            type="text"
            placeholder="아이디"
            autoComplete="username"
            autoCapitalize="none"
            value={loginId}
            onChange={(event) => setLoginId(event.target.value)}
          />
        </FormField>
        <FormField label="비밀번호" error={errors.password}>
          <Input
            ref={passwordRef}
            name="password"
            type="password"
            placeholder="비밀번호"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <div className="flex flex-wrap items-center justify-between gap-2 text-body-sm">
          <label className="flex min-h-11 items-center gap-2">
            <input
              type="checkbox"
              className="size-[18px] accent-teal-800"
              checked={keepLoggedIn}
              onChange={(event) => setKeepLoggedIn(event.target.checked)}
            />
            로그인 유지
          </label>
          <Link to={paths.passwordReset} className="text-ink-muted">
            비밀번호 찾기
          </Link>
        </div>

        <Button type="submit" className="w-full">
          로그인
        </Button>
      </form>

      <div aria-hidden="true" className="mt-1.5 flex items-center gap-3 text-caption text-ink-muted">
        <span className="h-px flex-1 bg-border" />
        처음 오셨나요?
        <span className="h-px flex-1 bg-border" />
      </div>
      <Button variant="goldOutline" to={paths.signup} className="w-full">
        <span className="sr-only">처음 오셨나요? </span>회원가입
      </Button>
    </AuthCard>
  )
}
