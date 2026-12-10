import { NextResponse } from "next/server"

import { createFormToken } from "@/lib/antispam"

// BO-1881: token formularza (czas otwarcia + podpis HMAC). Zawsze świeży, nigdy z cache.
export const dynamic = "force-dynamic"

export async function GET() {
  const token = createFormToken()
  if (!token) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 })
  }
  return NextResponse.json({ token }, { headers: { "Cache-Control": "no-store, max-age=0" } })
}
