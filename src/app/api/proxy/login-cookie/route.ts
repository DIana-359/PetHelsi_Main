import { NextResponse } from 'next/server'
import { authCookieOptions } from '@/lib/cookieOptions'

// The backend sends auth-token, refresh-token and user-id without HttpOnly.
// Forwarding its Set-Cookie headers verbatim handed both credentials to any
// script on the page, so we re-issue these two under our own flags instead.
const CREDENTIAL_COOKIES = ['auth-token', 'refresh-token']

type ParsedCookie = { name: string; value: string; maxAge?: number }

function parseSetCookie(header: string): ParsedCookie | null {
  const [pair, ...attributes] = header.split(';')
  const separator = pair.indexOf('=')
  if (separator === -1) return null

  const maxAgeAttribute = attributes.find(attribute =>
    attribute.trim().toLowerCase().startsWith('max-age='),
  )
  const maxAge = maxAgeAttribute
    ? Number(maxAgeAttribute.split('=')[1])
    : undefined

  return {
    name: pair.slice(0, separator).trim(),
    value: pair.slice(separator + 1).trim(),
    maxAge: Number.isFinite(maxAge) ? maxAge : undefined,
  }
}

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    const backendResponse = await fetch(`${process.env.API_URL}/v1/auth/login-cookie`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (!backendResponse.ok) {
      throw new Error('Backend login failed')
    }

    const data = await backendResponse.json()
    const backendCookies = backendResponse.headers.getSetCookie()

    const authTokenCookie = backendCookies.find(c => c.startsWith('auth-token='))
    const accessToken = authTokenCookie?.split(';')[0].replace('auth-token=', '') ?? null

    const response = NextResponse.json({ ...data, accessToken })

    // Every cookie goes through response.cookies: mixing it with a raw
    // headers.append('Set-Cookie') on the same response drops the appended
    // ones, which silently lost user-id.
    backendCookies.forEach(cookie => {
      const parsed = parseSetCookie(cookie)
      if (!parsed) return

      response.cookies.set(parsed.name, parsed.value, {
        ...authCookieOptions,
        // user-id is deliberately left readable — useCurrentUserId reads it
        // from document.cookie. Only the credentials get HttpOnly.
        httpOnly: CREDENTIAL_COOKIES.includes(parsed.name),
        // Keep whatever lifetime the backend chose rather than pinning our
        // own, so session length stays the backend's decision.
        ...(parsed.maxAge !== undefined ? { maxAge: parsed.maxAge } : {}),
      })
    })

    return response

  } catch (error) {
    console.error('Proxy error:', error)
    return NextResponse.json({ error: 'Login failed' }, { status: 401 })
  }
}
