const url = 'https://minesweeper.is/'
const title = 'Minesweeper Online - Play Classic'
const description =
  'Play Minesweeper online for free. The classic Windows puzzle game with a retro look: ' +
  'Beginner, Intermediate, Expert or a custom size.'
const image = `${url}minesweeper.png`

// Head tags beyond the title and description, which come from +config.
export function Head() {
  return (
    <>
      <link rel="canonical" href={url} />
      <meta name="theme-color" content="#008080" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Minesweeper" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  )
}
