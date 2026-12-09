import { useEffect } from 'react'

type PageMeta = {
  title: string
  description?: string
  /** Keeps unpublished and missing pages out of search results. */
  noindex?: boolean
}

function upsertMeta(name: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  const created = !element
  if (!element) {
    element = document.createElement('meta')
    element.name = name
    document.head.append(element)
  }
  return { element, created, previous: element.content }
}

/** Sets the document title and description for a route, restoring the defaults on leave. */
export function usePageMeta({ title, description, noindex = false }: PageMeta) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const descriptionMeta = description ? upsertMeta('description') : null
    if (descriptionMeta && description) descriptionMeta.element.content = description

    const robotsMeta = noindex ? upsertMeta('robots') : null
    if (robotsMeta) robotsMeta.element.content = 'noindex'

    return () => {
      document.title = previousTitle
      for (const meta of [descriptionMeta, robotsMeta]) {
        if (!meta) continue
        if (meta.created) meta.element.remove()
        else meta.element.content = meta.previous
      }
    }
  }, [title, description, noindex])
}
