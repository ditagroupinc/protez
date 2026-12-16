const resolveRange = (range, size) => {
  if ('suffix' in range) return { offset: size - range.suffix, length: range.suffix }

  const offset = range.offset ?? 0

  return { offset, length: range.length ?? size - offset }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET, HEAD' } })
    }

    const key = decodeURIComponent(new URL(request.url).pathname.slice(1))
    const object = key
      ? await env.FILES.get(key, { range: request.headers, onlyIf: request.headers })
      : null

    if (object === null) {
      return new Response('Not Found', { status: 404 })
    }

    const headers = new Headers()

    object.writeHttpMetadata(headers)
    headers.set('etag', object.httpEtag)
    headers.set('accept-ranges', 'bytes')

    if (!('body' in object)) {
      const isRevalidation =
        request.headers.has('if-none-match') || request.headers.has('if-modified-since')

      return new Response(null, { status: isRevalidation ? 304 : 412, headers })
    }

    const body = request.method === 'HEAD' ? null : object.body

    if (request.headers.has('range') && object.range) {
      const { offset, length } = resolveRange(object.range, object.size)

      headers.set('content-range', `bytes ${offset}-${offset + length - 1}/${object.size}`)
      headers.set('content-length', String(length))

      return new Response(body, { status: 206, headers })
    }

    headers.set('content-length', String(object.size))

    return new Response(body, { headers })
  },
}
