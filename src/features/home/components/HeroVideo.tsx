import { useState, useSyncExternalStore } from 'react'
import { heroMedia } from '../content'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches
}

/** 브라우저 '데이터 절약 모드' 여부 (지원하는 브라우저만) */
function isSaveData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return connection?.saveData === true
}

/**
 * 메인 배경 영상: 음소거·반복 자동재생.
 * - 영상 파일이 없거나 재생할 수 없으면 대표 이미지, 그것도 없으면 청록 바탕만 보인다.
 * - 데이터 절약 모드나 '동작 줄이기' 설정에서는 영상 대신 대표 이미지를 보여준다.
 */
export function HeroVideo() {
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const [videoFailed, setVideoFailed] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)

  const showVideo = !videoFailed && !reducedMotion && !isSaveData()

  return (
    <div aria-hidden="true" className="absolute inset-0">
      {showVideo ? (
        <video
          className="size-full object-cover"
          src={heroMedia.videoSrc}
          poster={posterFailed ? undefined : heroMedia.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        !posterFailed && (
          <img
            className="size-full object-cover"
            src={heroMedia.posterSrc}
            alt=""
            onError={() => setPosterFailed(true)}
          />
        )
      )}
      {/* 영상 위 글자가 잘 읽히도록 어둡게 덮는다 */}
      <div className="absolute inset-0 bg-teal-900/60" />
    </div>
  )
}
