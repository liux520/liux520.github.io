export interface Publication {
  title: string
  authors: string
  venue: string
  year: string
  type: 'journal' | 'conference'
  award?: string
  impactFactor?: number | string
  ccfRank?: 'A' | 'B' | 'C'
  image?: string
  abstract?: string
  showCite?: boolean
  links: {
    pdf?: string
    code?: string
    project?: string
  }
}
