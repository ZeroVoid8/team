import { config } from 'dotenv'
import { Secret } from "jsonwebtoken"
config()

// DB
export const DB = {
  DATABASE_URL: process.env.DATABASE_URL,
}

// Token -------------------------------------------
export const authToken = {
  token: process.env.AUTH_TOKEN ?? ''
}

// Server -------------------------------------------
interface Server {
  port: number,
  origin: string
  cookie: Secret
  cookieName: string
}
export const configSever: Server  = {
  port: Number(process.env.SERVER_PORT) ,
  origin: process.env.ORIGIN || '',
  cookie: process.env.COOKIE || '',
  cookieName: process.env.COOKIE_NAME || ''
}