import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

export type CardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** dark: 숫자 하나를 크게 보여주는 요약 카드(최근 점수 등). 한 화면에 하나만 */
  variant?: 'default' | 'dark'
  title?: ReactNode
  /** 제목 태그. 페이지 안 위치에 맞게 고른다 */
  titleAs?: 'h2' | 'h3' | 'h4'
}

/** 로그인 후 화면에서 내용을 묶는 흰 상자. 페이지 바탕(surface-muted) 위에 놓는다. 그림자 없음. */
export function Card({ variant = 'default', title, titleAs: Title = 'h3', className, children, ...rest }: CardProps) {
  const dark = variant === 'dark'
  return (
    <section
      {...rest}
      className={cn(
        'flex flex-col gap-3 p-6 rounded-xl border',
        dark ? 'bg-teal-800 border-teal-800 text-surface' : 'bg-surface border-border',
        className,
      )}
    >
      {title !== undefined && (
        <Title className={cn('m-0 text-card-title', dark ? 'text-surface' : 'text-teal-800')}>{title}</Title>
      )}
      {children}
    </section>
  )
}
