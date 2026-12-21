import { ExternalLink } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'

/** 강좌·후기·질답 외부 링크 카드 (PUB-07). 주소가 하나도 없으면 섹션을 숨긴다. */
export function ExternalLinksSection() {
  const links = [
    { href: siteLinks.courses, label: '강좌 보러가기' },
    { href: siteLinks.reviews, label: '수강후기' },
    { href: siteLinks.qna, label: '질문과 답변' },
  ].filter((link) => link.href)

  if (links.length === 0) return null

  return (
    <section aria-label="외부 링크" className="bg-surface-muted">
      <ul className="mx-auto m-0 grid max-w-content list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 px-5 py-12 sm:px-10">
        {links.map((link) => (
          <li key={link.label}>
            <ExternalLink
              href={link.href}
              showArrow={false}
              className="flex justify-between rounded-lg border border-border bg-surface p-6 text-[18px] font-bold text-teal-800 no-underline"
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
