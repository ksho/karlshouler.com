// Writes out/sitemap.xml from the pages `next build` exported. Runs after the
// build, so it lists what will actually be deployed.
//
// A page is left out if it carries a noindex robots tag (drafts, unlisted and
// redirect pages) or has no canonical URL of its own (/postsPage is the
// source page for /posts and canonicalises there).

const fs = require('fs')
const path = require('path')

const OUT_DIR = path.join(__dirname, '..', 'out')
const SKIP_DIRS = new Set(['_next', 'static', '404'])

const htmlFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return SKIP_DIRS.has(entry.name) ? [] : htmlFiles(full)
    return entry.name === 'index.html' ? [full] : []
  })

const urls = new Map()
for (const file of htmlFiles(OUT_DIR)) {
  const html = fs.readFileSync(file, 'utf8')
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1]
  if (!canonical) continue
  // Posts are named by publish date, which doubles as lastmod.
  const date = (canonical.match(/\/posts\/(\d{4}-\d{2}-\d{2})-/) || [])[1]
  urls.set(canonical, date)
}

const entries = [...urls.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([loc, date]) => `  <url><loc>${loc}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`)

fs.writeFileSync(
  path.join(OUT_DIR, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
)
console.log(`sitemap.xml: ${entries.length} URLs`)
