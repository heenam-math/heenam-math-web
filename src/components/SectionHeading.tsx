import type { ReactNode } from 'react'
import { cn } from './cn'

export type SectionHeadingProps = {
  /** 머리말: 영문 대문자나 짧은 한글. 예: 'CURRICULUM' */
  eyebrow?: ReactNode
  title: ReactNode
  /** 한 줄 소개 */
  lead?: ReactNode
  /** light: 흰 바탕 / dark: 청록 바탕 */
  tone?: 'light' | 'dark'
  titleAs?: 'h1' | 'h2' | 'h3'
  /** 제목 id. 섹션의 aria-labelledby 에 쓴다 */
  titleId?: string
  className?: string
}

/** 공개 홈페이지 섹션 머리: 머리말 → 제목 → 한 줄 소개. 섹션 위아래 여백은 py-22(88px). */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'light',
  titleAs: Title = 'h2',
  titleId,
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      {eyebrow !== undefined && (
        <p className={cn('m-0 mb-2 text-eyebrow', dark ? 'text-gold-500' : 'text-gold-700')}>{eyebrow}</p>
      )}
      <Title id={titleId} className={cn('m-0 text-section-title', dark ? 'text-surface' : 'text-teal-800')}>{title}</Title>
      {lead !== undefined && (
        <p className={cn('m-0 mt-2 text-body-lg', dark ? 'text-teal-200' : 'text-ink-muted')}>{lead}</p>
      )}
    </div>
  )
}
