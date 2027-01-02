/** Talks to the PHP backend in /api. Every failure becomes an ApiError. */
export class ApiError extends Error {
  constructor(message, fields = {}) {
    super(message)
    this.fields = fields
  }
}

const UNREACHABLE = 'We could not reach the server. Your text is still here, so try again in a moment.'

/** GET without a body, POST as JSON with one. */
export async function api(path, body) {
  let response
  let data
  try {
    response = await fetch(`/api${path}`, body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    data = await response.json()
  } catch {
    throw new ApiError(UNREACHABLE)
  }
  if (data.errors) throw new ApiError('Check the marked fields.', data.errors)
  if (!response.ok) throw new ApiError(response.status === 429 ? data.error : UNREACHABLE)
  return data
}
