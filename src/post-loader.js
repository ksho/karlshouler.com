const path = require('path')
const reactToHast = require('./react-to-hast')

// This markdown processing pipeline originally from
// https://github.com/wookiehangover/wookiehangover.com/tree/master/src

const postTemplate = (props, tree) => (`
import { Component } from 'react'
import Post from '../../src/components/Post'
import ComponentTree from '../../src/components/component-tree'
import components from '../../src/components/md-components'

export default (props) => {
  const data = ${JSON.stringify(props, null, 2)}
  const body = ${JSON.stringify(tree)}
  return (
    <Post {...data}>
      <ComponentTree {...body} components={components} />
    </Post>
  )
}
`)

// Frontmatter values arrive as raw strings, so a bare Boolean() would read
// `draft: false` as true.
const asBoolean = (value, fallback) => {
  if (value === undefined || value === '') return fallback
  return !/^(false|no|0)$/i.test(String(value).trim())
}

// Meta description for a post: the opening prose of the markdown body, with
// markup stripped, cut to roughly what a search snippet shows. A `description`
// in the frontmatter takes precedence.
const DESCRIPTION_LENGTH = 160

const excerpt = (source) => {
  const body = source.replace(/^---[\s\S]*?\n---/, '')
  let text = ''
  for (const block of body.split(/\n\s*\n/)) {
    const plain = block
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    // Headings, quotes, tables and code fences don't read as a summary.
    if (!plain || /^(#|>|\||```)/.test(plain)) continue
    text = text ? `${text} ${plain}` : plain
    if (text.length >= 80) break
  }
  if (text.length <= DESCRIPTION_LENGTH) return text
  return text.slice(0, DESCRIPTION_LENGTH).replace(/\s+\S*$/, '').replace(/[.,;:\s]+$/, '') + '…'
}

const compileMarkdown = (source) => new Promise((resolve, reject) => {
  reactToHast.process(source, (err, hast) => {
    if (err) reject(err)
      else resolve(hast)
  })
})

const renderPost = (source) => {
  return Promise.all([
    compileMarkdown(source),
  ]).then((output) => {
    const [ postHast, stats ] = output
    const { slug } = postHast.data
    const tags = postHast.data.categories ? JSON.parse(postHast.data.categories) : []
    const title = postHast.data.title.replace(/["]+/g, '');
    const draft = asBoolean(postHast.data.draft, false);
    const dateCreated = (postHast.data.created || postHast.data.date).split(' ')[0];
    const description = postHast.data.description || excerpt(source);
    const props = Object.assign({}, postHast.data, {
      path: `pages/posts/${slug}.js`,
      permalink: `posts/${slug}`,
      created: dateCreated,
      title: title,
      tags: tags,
      draft: draft,
      description: description,
    })
    return postTemplate(props, postHast.contents)
  })
}

module.exports = function(source, map) {
  const done = this.async()

  this.addDependency(path.resolve('./components/post.js'))
  this.addDependency(path.resolve('./components/md-components.js'))
  this.addDependency(path.resolve('./components/component-tree.js'))

  renderPost(source)
    .catch(done).then(post => done(null, post))
}
