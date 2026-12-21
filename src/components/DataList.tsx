import type { CSSProperties, Key, ReactNode } from 'react'
import { cn } from './cn'

export type DataListColumn<Row> = {
  key: string
  header: ReactNode
  render: (row: Row) => ReactNode
  /** grid 열 너비. 기본 1fr */
  width?: string
}

export type DataListProps<Row> = {
  columns: DataListColumn<Row>[]
  rows: Row[]
  getRowKey: (row: Row) => Key
  /** 목록 이름(스크린리더용). 예: '학생 목록' */
  label: string
  /** 줄이 없을 때 보여줄 문장 */
  emptyText?: ReactNode
  /** 이 너비보다 좁으면 가로 스크롤 */
  minWidth?: number
  className?: string
}

/**
 * 학생 목록·발송 이력·시험 기록처럼 줄 단위 목록. 표 대신 CSS grid 줄로 그린다.
 * 첫 칸(이름)은 상세 화면 링크, 줄 끝에는 작은 버튼(size="sm")을 둔다.
 * 연락처는 항상 가려서(010-****-1234) 보여준다.
 */
export function DataList<Row>({
  columns,
  rows,
  getRowKey,
  label,
  emptyText = '아직 없어요.',
  minWidth = 600,
  className,
}: DataListProps<Row>) {
  const gridStyle: CSSProperties = {
    gridTemplateColumns: columns.map((column) => column.width ?? '1fr').join(' '),
  }
  const lineClass = 'grid items-center gap-2 px-1 py-3'

  return (
    <div className={cn('overflow-x-auto', className)}>
      <div role="table" aria-label={label} className="text-body-sm" style={{ minWidth }}>
        <div role="row" className={cn(lineClass, 'border-b border-border text-caption text-ink-muted')} style={gridStyle}>
          {columns.map((column) => (
            <span key={column.key} role="columnheader">
              {column.header}
            </span>
          ))}
        </div>
        {rows.length === 0 ? (
          <p className="m-0 px-1 py-6 text-center text-ink-muted">{emptyText}</p>
        ) : (
          rows.map((row) => (
            <div key={getRowKey(row)} role="row" className={cn(lineClass, 'border-b border-divider')} style={gridStyle}>
              {columns.map((column) => (
                <span key={column.key} role="cell" className="min-w-0">
                  {column.render(row)}
                </span>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
