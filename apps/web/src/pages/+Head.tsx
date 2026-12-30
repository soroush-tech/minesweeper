import { usePageContext } from 'vike-react/usePageContext'
import { type PageData, SITE_URL } from '../utils/getPageData'

const image = `${SITE_URL}/minesweeper.png`

// Head tags beyond the title and description, which have their own files.
export function Head() {
  const data = usePageContext().data as PageData | undefined
  if (!data) return <meta name="robots" content="noindex" />
  const { url, title, description, page, alternates } = data

  return (
    <>
      <link rel="canonical" href={url} />
      {alternates.map((other) => (
        <link key={other.locale} rel="alternate" hrefLang={other.locale} href={other.url} />
      ))}
      {alternates.length > 0 && (
        <link rel="alternate" hrefLang="x-default" href={alternates[0].url} />
      )}
      <meta name="theme-color" content="#008080" />
      <link rel="manifest" href={`/manifest-${data.locale}.webmanifest`} />
      <link rel="apple-touch-icon" href="/minesweeper.png" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Minesweeper" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {!page && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoGame',
              name: 'Minesweeper',
              url,
              description,
              image,
              genre: 'Puzzle',
              gamePlatform: 'Web browser',
              offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
            }),
          }}
        />
      )}
    </>
  )
}
