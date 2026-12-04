// Generado por scripts/build-api.mjs — no editar a mano.

// api/_lib/auth.ts
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// api/_lib/http.ts
function json(status, data, headers = {}) {
  return {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
    body: JSON.stringify(data)
  };
}
function errorJson(status, message, extra = {}) {
  return json(status, { error: message, ...extra });
}
function readJson(req) {
  if (!req.body) return null;
  try {
    const parsed = JSON.parse(req.body);
    return parsed ?? null;
  } catch {
    return null;
  }
}
function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    const name = part.slice(0, i).trim();
    if (!name) continue;
    try {
      out[name] = decodeURIComponent(part.slice(i + 1).trim());
    } catch {
      out[name] = part.slice(i + 1).trim();
    }
  }
  return out;
}
function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = req.headers["x-forwarded-host"] ?? req.headers.host;
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// api/_lib/auth.ts
var COOKIE = "d25_admin";
var MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
function isProduction() {
  return Boolean(process.env.VERCEL);
}
function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? (isProduction() ? "" : "distrito25");
}
function authSecret() {
  return process.env.AUTH_SECRET ?? (isProduction() ? "" : "secreto-local-solo-para-desarrollo");
}
function authConfigured() {
  if (!isProduction()) return true;
  return Boolean(process.env.ADMIN_PASSWORD && process.env.AUTH_SECRET);
}
function sha256(value) {
  return createHash("sha256").update(value, "utf8").digest();
}
function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
function checkPassword(candidate) {
  const expected = adminPassword();
  if (!expected || !candidate) return false;
  return timingSafeEqual(sha256(candidate), sha256(expected));
}
function sign(payload) {
  return createHmac("sha256", authSecret()).update(payload, "utf8").digest("base64url");
}
function createSessionCookie() {
  const expires = Date.now() + MAX_AGE_SECONDS * 1e3;
  const payload = `admin.${expires}`;
  const value = `${payload}.${sign(payload)}`;
  const secure = isProduction() ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${MAX_AGE_SECONDS}${secure}`;
}
function clearSessionCookie() {
  const secure = isProduction() ? "; Secure" : "";
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}
function isAuthenticated(headers) {
  const value = parseCookies(headers.cookie)[COOKIE];
  if (!value) return false;
  const parts = value.split(".");
  if (parts.length !== 3) return false;
  const [role, expires, signature] = parts;
  if (role !== "admin") return false;
  const timestamp = Number(expires);
  if (!Number.isFinite(timestamp) || timestamp < Date.now()) return false;
  return safeEqual(signature, sign(`${role}.${expires}`));
}
var attempts = /* @__PURE__ */ new Map();
var MAX_ATTEMPTS = 6;
var WINDOW_MS = 15 * 60 * 1e3;
function tooManyAttempts(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.resetAt < now) return false;
  return entry.count >= MAX_ATTEMPTS;
}
function registerFailedAttempt(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || entry.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  entry.count += 1;
}
function clearAttempts(ip) {
  attempts.delete(ip);
}

// api/_lib/site-mode.ts
function siteIsOpen() {
  const mode = (process.env.VITE_SITE_MODE ?? "").trim().toLowerCase();
  if (mode) return mode === "open";
  return !process.env.VERCEL;
}

// api/_lib/store.ts
var MENU_PATH = "data/menu.json";
var LOCAL_DIR = ".local-data";
function storageMode() {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return "blob";
  return process.env.VERCEL ? "unconfigured" : "local";
}
async function blob() {
  return import("@vercel/blob");
}
async function fs() {
  return import("node:fs/promises");
}
async function path() {
  return import("node:path");
}
async function readMenu() {
  const mode = storageMode();
  if (mode === "blob") {
    const { list } = await blob();
    const { blobs } = await list({ prefix: MENU_PATH, limit: 1 });
    if (blobs.length === 0) return null;
    const res = await fetch(`${blobs[0].url}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  }
  if (mode === "local") {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()]);
    const file = nodePath.resolve(process.cwd(), LOCAL_DIR, "menu.json");
    try {
      return JSON.parse(await nodeFs.readFile(file, "utf8"));
    } catch {
      return null;
    }
  }
  return null;
}
async function writeMenu(menu) {
  const mode = storageMode();
  if (mode === "blob") {
    const { put } = await blob();
    await put(MENU_PATH, JSON.stringify(menu, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true
    });
    return;
  }
  if (mode === "local") {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()]);
    const dir = nodePath.resolve(process.cwd(), LOCAL_DIR);
    await nodeFs.mkdir(dir, { recursive: true });
    await nodeFs.writeFile(nodePath.join(dir, "menu.json"), JSON.stringify(menu, null, 2));
    return;
  }
  throw new Error("Falta conectar Vercel Blob: no hay d\xF3nde guardar la carta.");
}
async function putPhoto(name, bytes, contentType) {
  const mode = storageMode();
  if (mode === "blob") {
    const { put } = await blob();
    const result = await put(`productos/${name}`, Buffer.from(bytes), { access: "public", contentType });
    return result.url;
  }
  if (mode === "local") {
    const [nodeFs, nodePath] = await Promise.all([fs(), path()]);
    const dir = nodePath.resolve(process.cwd(), LOCAL_DIR, "uploads");
    await nodeFs.mkdir(dir, { recursive: true });
    await nodeFs.writeFile(nodePath.join(dir, name), bytes);
    return `/uploads/${name}`;
  }
  throw new Error("Falta conectar Vercel Blob: no hay d\xF3nde guardar las fotos.");
}

// api/_lib/core.ts
var MAX_ITEMS = 500;
var MAX_IMAGE_BYTES = 2.5 * 1024 * 1024;
var IMAGE_TYPES = /* @__PURE__ */ new Set(["image/webp", "image/jpeg", "image/png", "image/avif"]);
async function handleApi(req) {
  if (!siteIsOpen()) return errorJson(503, "El sitio est\xE1 cerrado por ahora", { closed: true });
  const route = req.path.replace(/^\/api\/?/, "").replace(/\/+$/, "");
  try {
    switch (route) {
      case "menu":
        if (req.method === "GET") return getMenu();
        if (req.method === "PUT") return putMenu(req);
        return errorJson(405, "M\xE9todo no permitido");
      case "session":
        if (req.method === "GET") return getSession(req);
        if (req.method === "POST") return postSession(req);
        if (req.method === "DELETE") return deleteSession();
        return errorJson(405, "M\xE9todo no permitido");
      case "upload":
        if (req.method === "POST") return uploadPhoto(req);
        return errorJson(405, "M\xE9todo no permitido");
      default:
        return errorJson(404, "Ruta no encontrada");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error inesperado";
    console.error("[api]", route, message);
    return errorJson(500, message);
  }
}
async function getMenu() {
  const menu = await readMenu();
  if (!menu) return errorJson(404, "Todav\xEDa no hay una carta publicada", { fallback: true });
  return json(200, menu);
}
async function putMenu(req) {
  if (!auth(req)) return errorJson(401, "Sesi\xF3n caducada: vuelve a entrar");
  if (!isSameOrigin(req)) return errorJson(403, "Origen no permitido");
  const body = readJson(req);
  const sections = sanitizeSections(body?.sections);
  if (!sections) return errorJson(422, "La carta enviada no tiene un formato v\xE1lido");
  const menu = { version: 1, updatedAt: (/* @__PURE__ */ new Date()).toISOString(), sections };
  await writeMenu(menu);
  return json(200, menu);
}
function sanitizeSections(input) {
  if (!Array.isArray(input) || input.length === 0) return null;
  const seen = /* @__PURE__ */ new Set();
  const sections = [];
  for (const rawSection of input) {
    if (!rawSection || typeof rawSection !== "object") return null;
    const section = rawSection;
    const id = cleanId(section.id);
    const name = cleanText(section.name, 80);
    if (!id || !name) return null;
    if (!Array.isArray(section.items)) return null;
    const items = [];
    for (const rawItem of section.items) {
      if (!rawItem || typeof rawItem !== "object") return null;
      const item = rawItem;
      const slug = cleanId(item.slug) ?? `plato-${items.length + 1}`;
      if (seen.has(slug)) return null;
      seen.add(slug);
      const itemName = cleanText(item.name, 120);
      const price = Number(item.price);
      if (!itemName || !Number.isFinite(price) || price < 0 || price > 1e6) return null;
      const photo = cleanPhotoUrl(item.photo);
      const variants = Array.isArray(item.variants) ? item.variants.map((v) => {
        if (!v || typeof v !== "object") return null;
        const variant = v;
        const url = cleanPhotoUrl(variant.url);
        const w = Number(variant.w);
        if (!url || !Number.isFinite(w) || w <= 0 || w > 4e3) return null;
        return { w: Math.round(w), url };
      }).filter((v) => v !== null) : [];
      items.push({
        slug,
        name: itemName,
        price: Math.round(price),
        unit: cleanText(item.unit, 40),
        photo,
        ...variants.length > 0 ? { variants } : {},
        section: id
      });
    }
    if (items.length > MAX_ITEMS) return null;
    sections.push({
      id,
      name,
      blurb: cleanText(section.blurb, 160),
      items
    });
  }
  const total = sections.reduce((n, s) => n + s.items.length, 0);
  return total > MAX_ITEMS ? null : sections;
}
function cleanText(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}
function cleanId(value) {
  if (typeof value !== "string") return "";
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}
function cleanPhotoUrl(value) {
  if (typeof value !== "string" || value.length === 0) return "";
  if (value.startsWith("/images/") || value.startsWith("/uploads/")) return value;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname.endsWith(".public.blob.vercel-storage.com")) return value;
  } catch {
    return "";
  }
  return "";
}
function auth(req) {
  return isAuthenticated(req.headers);
}
function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers["x-real-ip"] ?? "local";
}
function getSession(req) {
  return json(200, {
    authenticated: auth(req),
    configured: authConfigured(),
    storage: storageMode()
  });
}
async function postSession(req) {
  if (!authConfigured()) {
    return errorJson(503, "Falta configurar ADMIN_PASSWORD y AUTH_SECRET en Vercel");
  }
  if (!isSameOrigin(req)) return errorJson(403, "Origen no permitido");
  const ip = clientIp(req);
  if (tooManyAttempts(ip)) return errorJson(429, "Demasiados intentos. Espera 15 minutos.");
  const body = readJson(req);
  const password = typeof body?.password === "string" ? body.password : "";
  if (!checkPassword(password)) {
    registerFailedAttempt(ip);
    await new Promise((resolve) => setTimeout(resolve, 450));
    return errorJson(401, "Contrase\xF1a incorrecta");
  }
  clearAttempts(ip);
  return json(
    200,
    { authenticated: true, configured: true, storage: storageMode() },
    { "set-cookie": createSessionCookie() }
  );
}
function deleteSession() {
  return json(200, { authenticated: false }, { "set-cookie": clearSessionCookie() });
}
async function uploadPhoto(req) {
  if (!auth(req)) return errorJson(401, "Sesi\xF3n caducada: vuelve a entrar");
  if (!isSameOrigin(req)) return errorJson(403, "Origen no permitido");
  const body = readJson(req);
  const contentType = typeof body?.contentType === "string" ? body.contentType : "";
  const data = typeof body?.data === "string" ? body.data : "";
  if (!IMAGE_TYPES.has(contentType)) return errorJson(415, "Formato de imagen no admitido");
  if (!data) return errorJson(422, "Falta la imagen");
  let bytes;
  try {
    bytes = Buffer.from(data, "base64");
  } catch {
    return errorJson(422, "La imagen no se pudo decodificar");
  }
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_IMAGE_BYTES) {
    return errorJson(413, "La imagen debe pesar menos de 2,5 MB");
  }
  const base = cleanId(body?.filename) || "foto";
  const extension = contentType === "image/jpeg" ? "jpg" : contentType.split("/")[1];
  const name = `${base}-${Date.now().toString(36)}.${extension}`;
  const url = await putPhoto(name, bytes, contentType);
  return json(200, { url, bytes: bytes.byteLength });
}

// api/_lib/vercel.ts
function toApiRequest(req) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const query = {};
  for (const [key, value] of url.searchParams) query[key] = value;
  const headers = {};
  for (const [key, value] of Object.entries(req.headers)) {
    headers[key.toLowerCase()] = Array.isArray(value) ? value.join(", ") : value;
  }
  let body = "";
  if (typeof req.body === "string") body = req.body;
  else if (req.body !== void 0 && req.body !== null) body = JSON.stringify(req.body);
  return {
    method: (req.method ?? "GET").toUpperCase(),
    path: url.pathname,
    query,
    headers,
    body
  };
}
function sendApiResponse(res, response) {
  res.statusCode = response.status;
  for (const [key, value] of Object.entries(response.headers)) res.setHeader(key, value);
  res.end(response.body);
}
function serve(handle) {
  return async (req, res) => {
    try {
      sendApiResponse(res, await handle(toApiRequest(req)));
    } catch (error) {
      console.error("[api] fallo inesperado", error);
      const message = error instanceof Error ? error.message : "Error inesperado";
      if (res.headersSent) {
        res.end();
        return;
      }
      sendApiResponse(res, {
        status: 500,
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        body: JSON.stringify({ error: message })
      });
    }
  };
}

// api/_src/session.ts
var session_default = serve(handleApi);
export {
  session_default as default
};
