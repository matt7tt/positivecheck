// The sales platform moved to the positive-check project on 2026-11-27.
// PLATFORM_API_URL (also used by the lead form) points at its prod backend.
const BACKEND = (process.env.PLATFORM_API_URL || "https://mw-web-backend-service-prod-211706204014.us-west1.run.app").replace(/\/+$/, "")

export async function demoRequest(action: "options" | "verify" | "book", init: RequestInit = {}) {
  const key = process.env.DEMO_BOOKING_API_KEY
  if (!key) throw new Error("Demo booking is unavailable")
  const headers = new Headers(init.headers)
  headers.set("X-API-Key", key)
  return fetch(`${BACKEND}/api/demo-call/${action}`, {
    ...init, headers, cache: "no-store", signal: AbortSignal.timeout(20000),
  })
}
