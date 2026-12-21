import type { ReactNode } from 'react'
import { cn } from './cn'

export type CourseCardProps = {
  /** 기간 띠. 예: 'Step1. 구축·연습 [1-2월]' */
  period: ReactNode
  /** 교재 사진(투명 배경). 없으면 사진 칸을 그리지 않는다 */
  image?: { src: string; alt: string }
  /** 과정 이름. 영문 + 한글. 예: 'Etude 에튀드' */
  name: ReactNode
  description: ReactNode
  className?: string
}

/** 커리큘럼 단계 카드: 기간 띠 → 교재 사진 → 과정 이름 → 한 줄 설명. 띠 색은 모든 단계가 같다. */
export function CourseCard({ period, image, name, description, className }: CourseCardProps) {
  return (
    <article className={cn('flex flex-col overflow-hidden bg-surface border border-border rounded-lg', className)}>
      <div className="bg-teal-800 text-surface px-5 py-3.5 font-bold text-[15px]">{period}</div>
      {image && (
        <div className="flex justify-center bg-surface-muted px-4 pt-[18px] pb-2.5">
          <img src={image.src} alt={image.alt} className="block w-full max-w-[230px] h-auto" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="m-0 text-[22px] font-black text-teal-800">{name}</h3>
        <p className="m-0 text-body-sm text-ink-soft">{description}</p>
      </div>
    </article>
  )
}
