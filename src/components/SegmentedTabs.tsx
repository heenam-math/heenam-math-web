import { useRef, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { cn } from './cn'

export type SegmentedTabItem<T extends string> = {
  value: T
  label: string
  /** 다른 화면으로 넘어가는 탭이면 href를 준다(링크로 그림) */
  href?: string
}

export type SegmentedTabsProps<T extends string> = {
  items: SegmentedTabItem<T>[]
  value: T
  onChange?: (value: T) => void
  /** 탭 묶음의 이름(스크린리더용). 예: '문자 메뉴' */
  label: string
  className?: string
}

const trackClass = 'inline-flex w-fit gap-1 p-1 bg-surface-tint rounded-[10px]'
const itemClass = 'font-sans text-[14px] px-3.5 py-2 rounded-md border-0 no-underline cursor-pointer'
const selectedClass = 'bg-surface text-teal-800 font-bold'
const idleClass = 'bg-transparent text-ink-muted'

/** 한 화면 안에서 같은 주제의 2~3개 보기를 바꾸는 탭. 4개 이상이면 메뉴로 올린다. */
export function SegmentedTabs<T extends string>({ items, value, onChange, label, className }: SegmentedTabsProps<T>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const isLinkTabs = items.some((item) => item.href !== undefined)

  if (isLinkTabs) {
    return (
      <nav aria-label={label} className={cn(trackClass, className)}>
        {items.map((item) => {
          const selected = item.value === value
          return (
            <Link
              key={item.value}
              to={item.href ?? '#'}
              aria-current={selected ? 'page' : undefined}
              className={cn(itemClass, selected ? selectedClass : idleClass)}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    )
  }

  // 좌우 화살표로 탭 이동
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const step = event.key === 'ArrowRight' ? 1 : -1
    const next = (index + step + items.length) % items.length
    refs.current[next]?.focus()
    onChange?.(items[next].value)
  }

  return (
    <div role="tablist" aria-label={label} className={cn(trackClass, className)}>
      {items.map((item, index) => {
        const selected = item.value === value
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[index] = el
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange?.(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(itemClass, selected ? selectedClass : idleClass)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
