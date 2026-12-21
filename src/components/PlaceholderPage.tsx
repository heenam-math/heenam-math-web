type PlaceholderPageProps = {
  title: string
  /** 기능명세서 ID. 예: 'ADM-03' */
  specId?: string
}

/** 아직 만들지 않은 화면 자리. 실제 화면을 만들면 라우트에서 교체한다. */
export function PlaceholderPage({ title, specId }: PlaceholderPageProps) {
  return (
    <section className="flex flex-col gap-2">
      <h1 className="m-0 text-page-title text-teal-800">{title}</h1>
      <p className="m-0 text-body-sm text-ink-muted">
        준비 중인 화면이에요.{specId && ` (${specId})`}
      </p>
    </section>
  )
}
