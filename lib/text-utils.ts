/**
 * Splits a text node into individual character spans.
 * Returns the created span elements for GSAP animation.
 */
export function splitChars(element: HTMLElement): HTMLSpanElement[] {
  const text = element.textContent || ''
  element.textContent = ''
  const spans: HTMLSpanElement[] = []

  for (const char of text) {
    const span = document.createElement('span')
    span.className = 'char'
    span.textContent = char === ' ' ? '\u00A0' : char
    span.style.display = 'inline-block'
    span.style.willChange = 'transform, opacity'
    element.appendChild(span)
    spans.push(span)
  }

  return spans
}

/**
 * Splits text content into word spans.
 * Returns the created span elements for scroll-driven animation.
 */
export function splitWords(element: HTMLElement): HTMLSpanElement[] {
  const text = element.textContent || ''
  element.textContent = ''
  const words = text.split(/\s+/).filter(Boolean)
  const spans: HTMLSpanElement[] = []

  words.forEach((word, i) => {
    const span = document.createElement('span')
    span.className = 'word'
    span.textContent = word
    element.appendChild(span)
    spans.push(span)

    // Add whitespace text node between words for natural line-breaking
    if (i < words.length - 1) {
      element.appendChild(document.createTextNode(' '))
    }
  })

  return spans
}
