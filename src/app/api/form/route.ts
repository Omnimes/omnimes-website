import { NextResponse, type NextRequest } from "next/server"
import nodemailer from "nodemailer"
import Mail from "nodemailer/lib/mailer"

import { blockedResponse, checkSubmission, logBlocked } from "@/lib/antispam"

// Target: kontaktowy odbiorca formularza. Override przez env SUPPORT_EMAIL,
// w innym wypadku hardcoded support@omnimes.com.
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || "support@omnimes.com"

// SMTP — domyślnie OVH Mail Pro (ssl0.ovh.net:465). Override przez env
// gdy używasz innego providera (OVH Exchange = ex5.mail.ovh.net itp.).
const SMTP_HOST = process.env.SMTP_HOST || "ssl0.ovh.net"
const SMTP_PORT = Number(process.env.SMTP_PORT) || 465
const SMTP_SECURE = process.env.SMTP_SECURE !== "false" // domyślnie true (port 465)

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }
  // BO-1881: filtr antyspamowy przed jakąkolwiek wysyłką
  const verdict = checkSubmission(body)
  if (!verdict.ok) {
    logBlocked("form", verdict, body)
    return blockedResponse(verdict, "sent", SUPPORT_EMAIL)
  }
  const { name, lastName, company, email, phone, country, message } = body as Record<string, string>
  // BO-1558: obowiązkowe imię, firma, e-mail i wiadomość; nazwisko i telefon opcjonalne
  if (!name || !email || !message || !company) {
    return NextResponse.json(
      { error: "Wiadomość nie może zostać wysłana z powodu brakujących danych." },
      { status: 400 }
    )
  }

  // Bramka SMTP — autoryzacja kontem MY_EMAIL / MY_PASSWORD (OVH lub innego
  // providera wg env SMTP_HOST). Wiadomość trafia do SUPPORT_EMAIL.
  if (!process.env.MY_EMAIL || !process.env.MY_PASSWORD) {
    console.error("[api/form] Missing SMTP credentials (MY_EMAIL / MY_PASSWORD env vars)")
    return NextResponse.json(
      {
        error:
          "Formularz tymczasowo niedostępny (brak konfiguracji serwera pocztowego). " +
          "Prosimy o kontakt bezpośrednio: support@omnimes.com",
      },
      { status: 503 }
    )
  }

  const number = () => {
    if (!phone) return "—"
    if (country == "england") return "+44" + phone
    if (country == "poland") return "+48" + phone
    if (country == "switzerland") return "+41" + phone
    if (country == "germany") return "+49" + phone
    if (country == "spain") return "+34" + phone
    if (country == "france") return "+33" + phone
    if (country == "italy") return "+39" + phone
  }

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: process.env.MY_EMAIL,
      pass: process.env.MY_PASSWORD,
    },
  })

  const mailOptions: Mail.Options = {
    from: `OmniMES Contact Form <${process.env.MY_EMAIL}>`,
    to: SUPPORT_EMAIL,
    replyTo: email,
    subject: `Wiadomość z formularza kontaktowego: ${name} ${lastName} (${company})`,
    text: `
      Wiadomość od: ${name} ${lastName}
      Firma:        ${company}
      Email:        ${email}
      Telefon:      ${number()}
      Kraj:         ${country}

      Treść wiadomości:
      ${message}
    `,
  }

  try {
    await transport.sendMail(mailOptions)
    return NextResponse.json({ message: "sent", success: true })
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err)
    console.error("[api/form] sendMail failed:", errorMessage)
    return NextResponse.json(
      {
        error:
          "Nie udało się wysłać wiadomości. Prosimy spróbować ponownie lub napisać bezpośrednio: " +
          SUPPORT_EMAIL,
      },
      { status: 500 }
    )
  }
}
