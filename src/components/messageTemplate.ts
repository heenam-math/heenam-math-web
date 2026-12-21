/** 문자 템플릿의 #{변수} 자리 */
const VARIABLE_PATTERN = /#\{([^}]+)\}/g

export type TemplateSegment =
  | { type: 'text'; text: string }
  | { type: 'variable'; name: string; value?: string }

export type TemplateValues = Record<string, string | undefined>

/** 템플릿 본문을 글자 조각과 변수 조각으로 나눈다. */
export function parseTemplate(body: string, values: TemplateValues): TemplateSegment[] {
  const segments: TemplateSegment[] = []
  let lastIndex = 0

  for (const match of body.matchAll(VARIABLE_PATTERN)) {
    const index = match.index ?? 0
    if (index > lastIndex) segments.push({ type: 'text', text: body.slice(lastIndex, index) })
    const name = match[1]
    segments.push({ type: 'variable', name, value: values[name] })
    lastIndex = index + match[0].length
  }
  if (lastIndex < body.length) segments.push({ type: 'text', text: body.slice(lastIndex) })

  return segments
}

/** 비어 있는 변수 이름 목록. 하나라도 있으면 보내기 버튼을 막는다. */
export function findEmptyVariables(body: string, values: TemplateValues): string[] {
  const empty = parseTemplate(body, values)
    .filter((segment) => segment.type === 'variable' && !segment.value?.trim())
    .map((segment) => (segment as { name: string }).name)
  return [...new Set(empty)]
}
