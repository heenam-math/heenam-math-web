import { ExternalLink } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'
import { heroCopy } from '../content'
import { HeroVideo } from './HeroVideo'

/** 메인 히어로 (PUB-01): 배경 영상 위 슬로건 + 상담·커리큘럼 버튼 */
export function HeroSection() {
  return (
    <section id="top" aria-label="메인" className="relative overflow-hidden bg-teal-900">
      <HeroVideo />
      <div className="relative mx-auto flex min-h-[560px] max-w-content flex-col items-end justify-center gap-5 px-5 pt-30 pb-24 text-right sm:px-10">
        <p className="m-0 text-[15px] font-medium tracking-[0.04em] text-gold-500">{heroCopy.eyebrow}</p>
        <h1 className="m-0 text-[40px] leading-[1.15] font-black tracking-[-0.03em] text-surface sm:text-display">
          {heroCopy.titleLines.map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </h1>
        <div aria-hidden="true" className="h-[3px] w-16 bg-gold-500" />
        <p className="m-0 text-[18px] leading-[1.7] text-surface sm:text-[20px]">
          {heroCopy.subLines.map(([before, strong, after], index) => (
            <span key={before}>
              {index > 0 && <br />}
              {before}
              <b className="text-gold-500">{strong}</b>
              {after}
            </span>
          ))}
        </p>
        <div className="mt-2 flex flex-wrap justify-end gap-3">
          {siteLinks.kakaoChannel && (
            <ExternalLink
              href={siteLinks.kakaoChannel}
              showArrow={false}
              className="rounded-pill bg-gold-500 px-6 py-3.5 text-body-lg font-bold text-teal-800 no-underline"
            >
              카카오톡으로 상담하기
            </ExternalLink>
          )}
          <a
            href="#curriculum"
            className="rounded-pill border border-surface px-6 py-3.5 text-body-lg font-medium text-surface no-underline"
          >
            커리큘럼 보기
          </a>
        </div>
      </div>
    </section>
  )
}
