import { Button } from './Button'
import { paths } from '../app/paths'

/** 없는 주소로 들어왔을 때. */
export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-surface-muted px-10 text-center">
      <h1 className="m-0 text-page-title text-teal-800">페이지를 찾을 수 없어요</h1>
      <p className="m-0 text-body text-ink-muted">주소가 바뀌었거나 없는 페이지예요.</p>
      <Button to={paths.home}>홈으로</Button>
    </main>
  )
}
