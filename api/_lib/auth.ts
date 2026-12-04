import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

import { parseCookies } from './http'

// ---------------------------------------------------------------------------
// La contraseña no se guarda en la base de datos ni en el repositorio: vive en
// la variable de entorno ADMIN_PASSWORD (cifrada en Vercel) y solo la lee esta
// función en tiempo de ejecución. La sesión es una cookie firmada: el servidor
// no guarda nada, solo verifica la firma.

const COOKIE = 'd25_admin'
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7 // 7 días

/** En Vercel la app corre en producción; en local no hay VERCEL. */
export function isProduction(): boolean {
  return Boolean(process.env.VERCEL)
}

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? (isProduction() ? '' : 'distrito25')
}

function authSecret(): string {
  return process.env.AUTH_SECRET ?? (isProduction() ? '' : 'secreto-local-solo-para-desarrollo')
}

/** ¿Están definidas las variables necesarias para poder entrar al panel? */
export function authConfigured(): boolean {
  if (!isProduction()) return true
  return Boolean(process.env.ADMIN_PASSWORD && process.env.AUTH_SECRET)
}

function sha256(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest()
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

/** Comparación en tiempo constante: no filtra cuántos caracteres acertó. */
export function checkPassword(candidate: string): boolean {
  const expected = adminPassword()
  if (!expected || !candidate) return false
  return timingSafeEqual(sha256(candidate), sha256(expected))
}

function sign(payload: string): string {
  return createHmac('sha256', authSecret()).update(payload, 'utf8').digest('base64url')
}

export function createSessionCookie(): string {
  const expires = Date.now() + MAX_AGE_SECONDS * 1000
  const payload = `admin.${expires}`
  const value = `${payload}.${sign(payload)}`
  const secure = isProduction() ? '; Secure' : ''
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${MAX_AGE_SECONDS}${secure}`
}

export function clearSessionCookie(): string {
  const secure = isProduction() ? '; Secure' : ''
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`
}

export function isAuthenticated(headers: Record<string, string | undefined>): boolean {
  const value = parseCookies(headers.cookie)[COOKIE]
  if (!value) return false
  const parts = value.split('.')
  if (parts.length !== 3) return false
  const [role, expires, signature] = parts
  if (role !== 'admin') return false
  const timestamp = Number(expires)
  if (!Number.isFinite(timestamp) || timestamp < Date.now()) return false
  return safeEqual(signature, sign(`${role}.${expires}`))
}

// ---------------------------------------------------------------------------
// Límite de intentos por IP: frena la fuerza bruta aunque la función sea
// efímera. En memoria del proceso, suficiente para un panel de una persona.

const attempts = new Map<string, { count: number; resetAt: number }>()
const MAX_ATTEMPTS = 6
const WINDOW_MS = 15 * 60 * 1000

export function tooManyAttempts(ip: string): boolean {
  const now = Date.now()
  const entry = attempts.get(ip)
  if (!entry || entry.resetAt < now) return false
  return entry.count >= MAX_ATTEMPTS
}

export function registerFailedAttempt(ip: string): void {
  const now = Date.now()
  const entry = attempts.get(ip)
  if (!entry || entry.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return
  }
  entry.count += 1
}

export function clearAttempts(ip: string): void {
  attempts.delete(ip)
}
