// Fails when the web app's current version has no release notes file.
import { existsSync, readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('apps/web/package.json', 'utf8'))
const notes = `apps/web/release-notes/${version}.md`

if (!existsSync(notes) || !readFileSync(notes, 'utf8').startsWith(`## web@${version}`)) {
  console.error(`Missing release notes: ${notes} must exist and start with "## web@${version}".`)
  process.exit(1)
}
console.log(`Release notes found: ${notes}`)
