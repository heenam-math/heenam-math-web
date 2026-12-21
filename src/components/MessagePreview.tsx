import { cn } from './cn'
import { parseTemplate, type TemplateValues } from './messageTemplate'

export type MessagePreviewProps = {
  /** 템플릿 본문. #{학생명} 같은 변수를 포함한다 */
  body: string
  /** 변수 이름 → 채워진 값 */
  values: TemplateValues
  className?: string
}

/**
 * 문자가 실제로 어떻게 보일지 보여주는 말풍선.
 * 채워진 변수는 금색, 비어 있는 변수는 빨간 바탕에 #{변수} 이름 그대로 보여준다.
 * 보내기 버튼 비활성화는 findEmptyVariables()로 판단한다.
 */
export function MessagePreview({ body, values, className }: MessagePreviewProps) {
  const segments = parseTemplate(body, values)

  return (
    <div className={cn('bg-surface-tint rounded-[14px] p-3.5', className)}>
      <div className="bg-surface rounded-xl px-4 py-3.5 text-[14px] leading-[1.7] whitespace-pre-line">
        {segments.map((segment, index) => {
          if (segment.type === 'text') return <span key={index}>{segment.text}</span>
          const filled = Boolean(segment.value?.trim())
          return filled ? (
            <span key={index} className="bg-gold-100">
              {segment.value}
            </span>
          ) : (
            <span key={index} className="bg-danger-bg text-danger">
              {`#{${segment.name}}`}
              <span className="sr-only"> (비어 있음)</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
