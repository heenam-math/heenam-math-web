import type { ReactNode } from 'react'

type AuthCardProps = {
  title: string
  description?: ReactNode
  /** 카드 아래 안내문 */
  footer?: ReactNode
  children: ReactNode
}

/** 로그인·회원가입·비밀번호 찾기 화면의 가운데 흰 카드. */
export function AuthCard({ title, description, footer, children }: AuthCardProps) {
  return (
    <div className="mx-auto max-w-[500px] px-6 py-16">
      <section
        aria-labelledby="auth-title"
        className="flex flex-col gap-[18px] rounded-xl border border-border bg-surface px-9 py-10 max-sm:px-6"
      >
        <div className="flex flex-col gap-1.5 text-center">
          <h1 id="auth-title" className="m-0 text-[26px] font-black text-teal-800">
            {title}
          </h1>
          {description && <p className="m-0 text-body-sm text-ink-muted">{description}</p>}
        </div>
        {children}
      </section>
      {footer && <div className="mt-5 text-center text-caption leading-[1.6] text-ink-muted">{footer}</div>}
    </div>
  )
}
