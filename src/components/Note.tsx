import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

export type NoteProps = HTMLAttributes<HTMLDivElement> & {
  /** 금색 굵은 머리글. 예: '선생님 코멘트' */
  label?: ReactNode
}

/** 카드 안의 강조 메모(선생님 코멘트 등). */
export function Note({ label, className, children, ...rest }: NoteProps) {
  return (
    <div {...rest} className={cn('bg-surface-muted rounded-[10px] p-4 text-[14px] leading-[1.7]', className)}>
      {label !== undefined && (
        <>
          <b className="text-gold-700">{label}</b>
          <br />
        </>
      )}
      {children}
    </div>
  )
}
