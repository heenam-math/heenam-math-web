import { ExternalLink } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'

/** 모바일 화면 하단 고정 상담문의 버튼 (PUB-09). 카카오톡 채널 주소가 있을 때만. */
export function MobileConsultButton() {
  if (!siteLinks.kakaoChannel) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-10 bg-surface/95 p-3 md:hidden">
      <ExternalLink
        href={siteLinks.kakaoChannel}
        showArrow={false}
        className="flex min-h-12 items-center justify-center rounded-pill bg-gold-500 text-body-lg font-bold text-teal-800 no-underline"
      >
        카카오톡으로 상담하기
      </ExternalLink>
    </div>
  )
}
