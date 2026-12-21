import { SectionHeading } from '../../../components'
import { features } from '../content'

/** 2028 새 수능 특징 4개 카드 (PUB-02) */
export function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="mx-auto max-w-content px-5 py-22 sm:px-10">
      <SectionHeading
        titleId="features-title"
        eyebrow="WHY 최희남 수학"
        title="2028학년도 새 수능을 위한 최희남 수학의 특징"
        className="mb-10"
      />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
        {features.map((feature, index) => (
          <li key={feature} className="flex flex-col gap-3 rounded-lg border border-border p-7">
            <span aria-hidden="true" className="text-[28px] font-black text-gold-700">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="m-0 text-[19px] font-bold text-teal-800">{feature}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
