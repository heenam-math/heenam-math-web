import { CourseCard, SectionHeading, StatusBadge } from '../../../components'
import { curriculumSteps, specialPrograms } from '../content'

/** 커리큘럼: 아뜰리에 4단계 + 특강 (PUB-04) */
export function CurriculumSection() {
  return (
    <section id="curriculum" aria-labelledby="curriculum-title" className="mx-auto max-w-content px-5 py-22 sm:px-10">
      <SectionHeading
        titleId="curriculum-title"
        eyebrow="CURRICULUM"
        title="최희남 수학 아뜰리에 ATELIER"
        lead="고퀄리티 차별화된 콘텐츠와 함께하는 탄탄한 커리큘럼"
        className="mb-10"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
        {curriculumSteps.map((step) => (
          <CourseCard
            key={step.name}
            period={step.period}
            name={step.name}
            description={step.description}
            image={step.image}
          />
        ))}
      </div>

      <h3 className="m-0 mt-10 mb-4 text-[15px] font-black tracking-[0.06em] text-gold-700">SPECIAL PROGRAM</h3>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {specialPrograms.map((program) => (
          <article key={program.badge} className="flex flex-col gap-2.5 rounded-lg border border-border p-[22px]">
            <StatusBadge variant="brand" className="self-start">
              {program.badge}
            </StatusBadge>
            <h4 className="m-0 text-[22px] font-black text-teal-800">
              {program.name} <span className="text-[15px] text-gold-700">{program.englishName}</span>
            </h4>
            <p className="m-0 text-body-sm text-ink-soft">
              {program.descriptionLines.map((line, index) => (
                <span key={line}>
                  {index > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
            {program.images.length > 0 && (
              <div className="mt-auto flex justify-center gap-2 rounded-md bg-surface-muted p-3">
                {program.images.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} className="h-auto w-[44%] max-w-[120px]" />
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
