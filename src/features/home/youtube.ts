/**
 * 유튜브 주소를 임베드 주소로 바꾼다. 알아볼 수 없는 주소면 undefined.
 * 지원: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID, youtube.com/shorts/ID
 */
export function toYouTubeEmbedUrl(url: string): string | undefined {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return undefined
  }

  const host = parsed.hostname.replace(/^www\.|^m\./, '')
  let videoId: string | null = null

  if (host === 'youtu.be') {
    videoId = parsed.pathname.slice(1)
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') videoId = parsed.searchParams.get('v')
    else videoId = parsed.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1] ?? null
  }

  if (!videoId || !/^[\w-]{6,}$/.test(videoId)) return undefined
  return `https://www.youtube-nocookie.com/embed/${videoId}`
}
