import type { AnchorHTMLAttributes } from 'react'

export type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> & {
  href: string
  /** ↗ 표시를 붙일지 (기본 true) */
  showArrow?: boolean
}

/** 외부 사이트로 새 탭에서 이동하는 링크. 디자인 시스템 규칙대로 ↗를 붙인다. */
export function ExternalLink({ showArrow = true, children, ...rest }: ExternalLinkProps) {
  return (
    <a {...rest} target="_blank" rel="noopener noreferrer">
      {children}
      {showArrow && <span aria-hidden="true"> ↗</span>}
      <span className="sr-only"> (새 창)</span>
    </a>
  )
}
