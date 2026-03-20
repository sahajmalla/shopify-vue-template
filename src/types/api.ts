export type PingResponse = {
  ok?: boolean
  time?: string
  [key: string]: unknown
}

export type MeResponse = {
  shop?: string
  email?: string
  [key: string]: unknown
}

export type Settings = {
  featureEnabled: boolean
  defaultMessage: string
  [key: string]: unknown
}
