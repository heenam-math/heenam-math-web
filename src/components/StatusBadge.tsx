import type { HTMLAttributes } from 'react'
import { cn } from './cn'

/**
 * done: 완료·성공·가입 완료 / partial: 미흡·미가입·나에게만 공개 / missing: 미제출·실패
 * neutral: 분류(복습영상, 반 이름) / brand·accent: 표시(특강 기간, 관리 1·2·3)
 */
export type StatusBadgeVariant = 'done' | 'partial' | 'missing' | 'neutral' | 'brand' | 'accent'

export type StatusBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: StatusBadgeVariant
}

const variantClass: Record<StatusBadgeVariant, string> = {
  done: 'text-success bg-success-bg',
  partial: 'text-warning bg-warning-bg',
  missing: 'text-danger bg-danger-bg',
  neutral: 'text-teal-800 bg-surface-tint',
  brand: 'text-surface bg-teal-800',
  accent: 'text-teal-800 bg-gold-500',
}

/** 상태·분류를 짧게 보여주는 배지. 누를 수 없고, 색만으로 구분하지 않도록 항상 글자를 넣는다. */
export function StatusBadge({ variant = 'neutral', className, ...rest }: StatusBadgeProps) {
  return (
    <span
      {...rest}
      className={cn('inline-block text-badge px-3 py-1 rounded-pill', variantClass[variant], className)}
    />
  )
}
