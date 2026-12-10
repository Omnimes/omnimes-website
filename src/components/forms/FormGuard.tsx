"use client"

// BO-1881: strona klienta filtra antyspamowego — token formularza i pole-pułapka.
import { useCallback, useEffect, useRef, useState } from "react"

import { HONEYPOT_FIELD, TOKEN_FIELD } from "@/lib/antispamFields"

export function useFormGuard() {
  const token = useRef<string>("")
  const [honeypot, setHoneypot] = useState("")

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/form-token", { cache: "no-store" })
      const data = await res.json()
      token.current = typeof data?.token === "string" ? data.token : ""
    } catch {
      token.current = ""
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  /** Pola do dołączenia do wysyłanego JSON-a. */
  const guardFields = useCallback(
    () => ({ [TOKEN_FIELD]: token.current, [HONEYPOT_FIELD]: honeypot }),
    [honeypot]
  )

  return { guardFields, refresh, honeypot, setHoneypot }
}

/** Pole-pułapka: poza ekranem, niedostępne z klawiatury i dla czytników ekranu. */
export function HoneypotField({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
    >
      <label htmlFor={HONEYPOT_FIELD}>Website</label>
      <input
        id={HONEYPOT_FIELD}
        name={HONEYPOT_FIELD}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
