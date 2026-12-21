import { ExternalLink, SectionHeading } from '../../../components'
import { siteLinks } from '../../settings/siteLinks'
import { books } from '../content'

/** 교재소개 갤러리 + 교재 페이지 링크 (PUB-06). 표지 사진이 없으면 칸에 교재 이름을 보여준다. */
export function BooksSection() {
  return (
    <section id="books" aria-labelledby="books-title" className="mx-auto max-w-content px-5 py-22 sm:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading titleId="books-title" eyebrow="BOOKS" title="교재소개" />
        {siteLinks.books && (
          <ExternalLink
            href={siteLinks.books}
            className="rounded-pill border border-teal-800 px-5 py-2.5 text-body font-medium text-teal-800 no-underline"
          >
            교재 페이지로 이동
          </ExternalLink>
        )}
      </div>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-5 gap-y-6 p-0">
        {books.map((book) => (
          <li key={book.name}>
            <figure className="m-0 flex flex-col gap-2.5">
              <div className="flex h-[170px] items-center justify-center rounded-[10px] bg-surface-muted px-3 py-[18px]">
                {book.image ? (
                  <img src={book.image.src} alt={book.image.alt} className="h-auto max-h-[150px] w-auto max-w-full" />
                ) : (
                  <span aria-hidden="true" className="text-center text-card-title text-teal-800">
                    {book.name}
                  </span>
                )}
              </div>
              <figcaption className="flex flex-col gap-0.5">
                <b className="text-body-lg text-teal-800">{book.name}</b>
                <span className="text-caption text-ink-muted">{book.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
