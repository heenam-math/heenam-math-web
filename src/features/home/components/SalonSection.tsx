import { SectionHeading, StatusBadge } from '../../../components'
import { salonPrograms } from '../content'

/** 관리프로그램: 살롱 관리 1·2·3 (PUB-05). 예시 이미지는 content.ts 에 넣으면 보인다. */
export function SalonSection() {
  return (
    <section id="salon" aria-labelledby="salon-title" className="bg-teal-800 text-surface">
      <div className="mx-auto max-w-content px-5 py-22 sm:px-10">
        <SectionHeading
          titleId="salon-title"
          tone="dark"
          eyebrow="관리프로그램"
          title="최희남 수학 살롱 SALON"
          lead="1:1 맞춤 설계와 세심한 피드백으로 완성하는 체계적인 학습 관리"
          className="mb-10"
        />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5 p-0">
          {salonPrograms.map((program) => (
            <li key={program.badge} className="flex flex-col gap-3.5 rounded-lg border border-teal-600 p-6">
              <StatusBadge variant="accent" className="self-start">
                {program.badge}
              </StatusBadge>
              <p className="m-0 text-[17px] leading-[1.5] font-bold">{program.text}</p>
              {program.image && (
                <img src={program.image.src} alt={program.image.alt} className="h-auto w-full rounded-md" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
