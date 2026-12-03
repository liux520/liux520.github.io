import { Award, BookOpen, Code, Download, ExternalLink } from 'lucide-react'
import type { Publication } from '../types/publication'
import { publicationCitations } from '../publicationCitations'
import CiteButton from './CiteButton'
import ResponsiveImage from './ResponsiveImage'

interface Props {
  publication: Publication
  showAbstract?: boolean
}

export default function PublicationCard({
  publication: pub,
  showAbstract = false,
}: Props) {
  const citation = publicationCitations[pub.title]
  const links = [
    { href: pub.links.pdf, label: 'PDF', icon: Download },
    { href: pub.links.code, label: 'Code', icon: Code },
    { href: pub.links.project, label: 'Project', icon: ExternalLink },
  ]

  return (
    <article className="group relative overflow-visible rounded-2xl bg-white/90 p-4 shadow-card backdrop-blur-md transition-shadow hover:shadow-card-lg dark:bg-slate-800/80 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div className="order-1 flex h-32 w-full flex-shrink-0 items-center justify-center sm:order-none sm:h-28 sm:w-40 lg:h-36 lg:w-48">
          {pub.image ? (
            <a href={encodeURI(pub.image)} target="_blank" rel="noopener noreferrer"
              aria-label={`View full-size figure for ${pub.title}`}
              className="relative block h-full w-full overflow-hidden rounded-xl bg-white shadow-sm">
              <ResponsiveImage src={pub.image} alt={pub.title}
                className="absolute inset-0 h-full w-full object-contain" />
            </a>
          ) : (
            <div role="img" aria-label="Publication thumbnail unavailable"
              className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800">
              <BookOpen aria-hidden="true" className="h-12 w-12 text-slate-400" />
            </div>
          )}
        </div>
        <div className="order-2 min-w-0 flex-1 sm:order-none">
          {pub.award && (
            <span className="mb-3 inline-flex items-center gap-1 rounded-full bg-award-500 px-3 py-1 text-xs font-semibold text-white">
              <Award className="h-3 w-3" />{pub.award}
            </span>
          )}
          <h3 className="mb-2 line-clamp-2 text-base font-bold text-slate-800 group-hover:text-primary-500 dark:text-slate-200 sm:text-lg lg:text-xl">
            {pub.title}
          </h3>
          <p className="mb-2 text-sm text-slate-600 dark:text-slate-400"
            dangerouslySetInnerHTML={{ __html: pub.authors.replace(
              'Xiao Liu', '<strong class="font-semibold text-slate-900 dark:text-slate-200">Xiao Liu</strong>'
            ) }} />
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <p className="font-medium text-primary-600 dark:text-primary-400">{pub.venue} ({pub.year})</p>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {pub.type === 'journal' ? '📄 Journal' : '📋 Conf'}
            </span>
            {pub.type === 'journal' && pub.impactFactor && (
              <span className="rounded-md border border-award-200 bg-award-50 px-2 py-0.5 text-xs font-semibold text-award-600 dark:bg-award-950/40">★ IF {pub.impactFactor}</span>
            )}
            {pub.type === 'conference' && pub.ccfRank && (
              <span className="rounded-md border border-award-200 bg-award-50 px-2 py-0.5 text-xs font-semibold text-award-600 dark:bg-award-950/40">★ CCF {pub.ccfRank}</span>
            )}
          </div>
          {showAbstract && pub.abstract && (
            <p className="mb-3 line-clamp-2 text-xs text-slate-600 dark:text-slate-400 sm:text-sm">{pub.abstract}</p>
          )}
          <div className="flex flex-wrap gap-2">
            {links.map(link => link.href && (
              <a key={link.label} href={link.href}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-primary-500 hover:text-white dark:bg-slate-700 dark:text-slate-300">
                <link.icon className="h-3.5 w-3.5" />{link.label}
              </a>
            ))}
            {pub.showCite !== false && citation && <CiteButton citation={citation} title={pub.title} />}
          </div>
        </div>
      </div>
    </article>
  )
}
