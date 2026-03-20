import type { MeResponse, PingResponse, Settings } from '@/types/api'
import { getSessionToken } from './shopify'

export type ApiConfig = {
  baseUrl: string
  getToken: () => Promise<string>
}

export class ApiError extends Error {
  status: number
  body?: unknown

  constructor(message: string, status: number, body?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

const normalizeBaseUrl = (baseUrl: string): string => baseUrl.replace(/\/+$/, '')
const joinUrl = (baseUrl: string, path: string): string =>
  `${normalizeBaseUrl(baseUrl)}${path.startsWith('/') ? path : `/${path}`}`

const defaultConfig: ApiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  getToken: getSessionToken,
}

const parseBody = async <T>(response: Response): Promise<T> => {
  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return (await response.json()) as T
  }

  return (await response.text()) as T
}

const request = async <T>(
  path: string,
  options: RequestInit = {},
  config: ApiConfig = defaultConfig,
): Promise<T> => {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  const token = await config.getToken()
  headers.set('Authorization', `Bearer ${token}`)

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(joinUrl(config.baseUrl, path), {
    ...options,
    headers,
  })

  if (!response.ok) {
    const body = await parseBody<unknown>(response).catch(() => undefined)
    throw new ApiError(response.statusText || 'Request failed', response.status, body)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return parseBody<T>(response)
}

export const createApiClient = (config?: Partial<ApiConfig>) => {
  const merged: ApiConfig = {
    ...defaultConfig,
    ...config,
  }

  return {
    ping: () => request<PingResponse>('/api/ping', undefined, merged),
    me: () => request<MeResponse>('/api/me', undefined, merged),
    getSettings: () => request<Settings>('/api/settings', undefined, merged),
    updateSettings: (settings: Settings) =>
      request<Settings>(
        '/api/settings',
        {
          method: 'POST',
          body: JSON.stringify(settings),
        },
        merged,
      ),
  }
}

export type ApiClient = ReturnType<typeof createApiClient>

export const api = createApiClient()
