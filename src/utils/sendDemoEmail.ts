import { DemoFormData } from "@/components/FormDemo"

export type SendResult = { message: string; type: "success" | "error"; code?: string }

// BO-1881: `extra` = pola filtra antyspamowego (token formularza, pole-pułapka);
// `code` z odpowiedzi mówi formularzowi, który komunikat pokazać (retry / manual).
export const sendDemoEmail = async (
  data: DemoFormData,
  extra: Record<string, string> = {}
): Promise<SendResult> => {
  try {
    const res = await fetch(`/api/demo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...data, ...extra }),
    })
    const { error, message, code } = await res.json()
    if (res.ok && message) {
      return { message, type: "success" }
    }
    return { message: String(error ?? ""), type: "error", code }
  } catch (err: unknown) {
    return { message: String(err), type: "error" }
  }
}
