import { SectionHeading } from '../../../components'
import { biography, lectureVideoUrl } from '../content'
import { toYouTubeEmbedUrl } from '../youtube'

/** 강사소개·약력 + 대표 강의영상 (PUB-03). 영상 주소가 없으면 약력만 보인다. */
export function TeacherSection() {
  const embedUrl = lectureVideoUrl ? toYouTubeEmbedUrl(lectureVideoUrl) : undefined

  return (
    <section id="teacher" aria-labelledby="teacher-title" className="bg-surface-muted">
      <div className="mx-auto flex max-w-content flex-wrap items-start gap-12 px-5 py-22 sm:px-10">
        {embedUrl && (
          <div className="aspect-video flex-[1_1_520px] overflow-hidden rounded-lg bg-teal-900">
            <iframe
              className="size-full border-0"
              src={embedUrl}
              title="최희남 선생님 대표 강의영상"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}
        <div className="flex flex-[1_1_420px] flex-col gap-4">
          <SectionHeading titleId="teacher-title" eyebrow="강사소개" title="약력 및 경력" />
          <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-body">
            {biography.map((item) => (
              <li key={item.text} className={item.mark ? undefined : 'text-ink-muted'}>
                {item.mark && (
                  <b className={item.mark === '現' ? 'text-gold-700' : 'text-ink-muted'}>{item.mark} </b>
                )}
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
