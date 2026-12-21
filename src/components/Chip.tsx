import type { ButtonHTMLAttributes } from 'react'
import { cn } from './cn'

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> & {
  /**
   * filter: 반·분류·상태 필터 등 고르는 칩 (selected로 선택 표시)
   * variable: 문자 템플릿에 #{변수}를 넣는 칩 (문자 화면 전용)
   */
  variant?: 'filter' | 'variable'
  /** filter 칩의 선택 여부 */
  selected?: boolean
}

/** 한 줄에 칩이 6개를 넘으면 선택창(select)으로 바꾼다. */
export function Chip({ variant = 'filter', selected = false, className, type = 'button', ...rest }: ChipProps) {
  if (variant === 'variable') {
    return (
      <button
        type={type}
        {...rest}
        className={cn(
          'font-sans text-[13px] leading-[1.2] px-3 py-1.5 rounded-pill border cursor-pointer',
          'bg-warning-bg border-gold-100 text-warning',
          className,
        )}
      />
    )
  }

  return (
    <button
      type={type}
      aria-pressed={selected}
      {...rest}
      className={cn(
        'font-sans text-[14px] leading-[1.2] px-[18px] py-[9px] rounded-pill border cursor-pointer',
        selected
          ? 'bg-teal-800 border-teal-800 text-surface font-bold'
          : 'bg-surface border-border-strong text-teal-800',
        className,
      )}
    />
  )
}
