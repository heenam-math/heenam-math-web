import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router'
import { cn } from './cn'

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'quiet' | 'goldOutline' | 'danger'

type CommonProps = {
  /** primary: 로그인·저장 / accent: 화면의 가장 중요한 행동(한 화면에 하나) / outline: 두 번째 행동
   *  quiet: 자주 안 누르는 행동 / goldOutline: 로그인 화면의 회원가입 / danger: 삭제(확인창 필수) */
  variant?: ButtonVariant
  /** sm: 표 안의 작은 버튼(높이 32px). 그 외는 md(최소 44px) */
  size?: 'md' | 'sm'
  /** 공개 홈페이지 CTA처럼 둥근 버튼 */
  pill?: boolean
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined }
/** 앱 안의 다른 화면으로 이동: to (react-router 링크) */
type ButtonAsRouterLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; href?: undefined }
/** 외부 사이트로 이동: href (<a>) */
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined }

/** 이동은 링크(to/href), 동작 실행은 버튼. */
export type ButtonProps = ButtonAsButton | ButtonAsRouterLink | ButtonAsLink

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-teal-800 text-surface border-teal-800',
  accent: 'bg-gold-500 text-teal-800 border-gold-500',
  outline: 'bg-surface text-teal-800 border-teal-800',
  quiet: 'bg-surface text-teal-800 border-border-strong font-normal',
  goldOutline: 'bg-surface text-gold-700 border-[1.5px] border-gold-500',
  danger: 'bg-surface text-danger border-danger-border font-normal',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', pill = false, className, ...rest } = props

  const classes = cn(
    'inline-flex items-center justify-center gap-2 border font-sans font-bold leading-[1.2] no-underline cursor-pointer',
    size === 'sm'
      ? 'min-h-8 px-3 py-1.5 text-[13px] rounded-sm'
      : 'min-h-11 px-5 py-3 text-[15px] rounded-md',
    pill && 'rounded-pill px-6 py-3.5',
    variantClass[variant],
    'disabled:bg-gold-100 disabled:border-gold-100 disabled:text-warning disabled:cursor-not-allowed',
    className,
  )

  if (rest.to !== undefined) {
    const { to, ...linkRest } = rest as ButtonAsRouterLink
    return <Link to={to} {...linkRest} className={classes} />
  }

  if (rest.href !== undefined) {
    return <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes} />
  }

  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return <button type={type} {...buttonRest} className={classes} />
}
