import { Link } from 'react-router'
import { paths } from '../../../app/paths'
import { ExternalLink } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'

export function HomeFooter() {
  return (
    <footer className="bg-teal-900 text-teal-200">
      <div className="mx-auto flex max-w-content flex-wrap justify-between gap-4 px-5 py-10 text-[14px] sm:px-10">
        <div className="flex flex-col gap-1.5">
          <b className="text-body-lg text-gold-500">최희남 수학연구소</b>
          {/* TODO: 주소·사업자 정보 확정되면 입력 */}
          <span>[주소 · 사업자 정보 입력]</span>
        </div>
        <div className="flex flex-wrap items-start gap-5">
          <Link to={paths.privacy} className="text-teal-200">
            개인정보처리방침
          </Link>
          {siteLinks.kakaoChannel && (
            <ExternalLink href={siteLinks.kakaoChannel} className="text-teal-200">
              카카오톡 채널
            </ExternalLink>
          )}
        </div>
      </div>
    </footer>
  )
}
