const FORBIDDEN_TAGS = ['script', 'style', 'iframe', 'object', 'embed', 'form', 'svg', 'math', 'template', 'noscript', 'link', 'meta', 'base']

function isSafeUrl(raw: string): boolean {
  const value = raw.replace(/[\u0000-\u001F\u007F\s]+/g, '').toLowerCase()
  if (!value) return true
  if (value.startsWith('/') || value.startsWith('#') || value.startsWith('./') || value.startsWith('../')) {
    return true
  }
  return (
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('mailto:') ||
    value.startsWith('tel:')
  )
}

function regexFallbackSanitize(html: string): string {
  let clean = html
  for (const tag of FORBIDDEN_TAGS) {
    const paired = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'gi')
    const single = new RegExp(`<${tag}\\b[^>]*\\/?>`, 'gi')
    clean = clean.replace(paired, '').replace(single, '')
  }
  clean = clean.replace(/\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  clean = clean.replace(/\s+(href|src|xlink:href)\s*=\s*(["'])\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"']*\2/gi, '')
  return clean
}

export function sanitizeHtml(input: string): string {
  if (!input) return ''

  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return regexFallbackSanitize(input)
  }

  const doc = new DOMParser().parseFromString(input, 'text/html')

  for (const tag of FORBIDDEN_TAGS) {
    const nodes = doc.body.querySelectorAll(tag)
    nodes.forEach((node) => node.remove())
  }

  const elements = doc.body.querySelectorAll('*')
  elements.forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase()
      const value = attr.value

      if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction' || name === 'style') {
        el.removeAttribute(attr.name)
        continue
      }

      if (name === 'href' || name === 'src' || name === 'xlink:href') {
        if (!isSafeUrl(value)) {
          el.removeAttribute(attr.name)
        }
      }
    }

    if (el.tagName.toLowerCase() === 'a' && el.getAttribute('target') === '_blank') {
      el.setAttribute('rel', 'noopener noreferrer')
    }
  })

  return doc.body.innerHTML
}
