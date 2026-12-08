export const CONTACT_EMAIL = "aroukoumeisrael@gmail.com";

export function contactEmailLink(data) {
  const subject = `Contact portfolio — ${data.company || data.name || "Nouveau message"}`;
  const body = `${data.message || ""}\n\nNom : ${data.name || ""}\nE-mail : ${data.email || ""}\nEntreprise / projet : ${data.company || ""}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendContactMessage(data, request = fetch) {
  const response = await request(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, _replyto: data.email }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error("Contact service unavailable");
  const result = await response.json();
  if (result.success !== true && result.success !== "true") {
    throw new Error("Contact submission not confirmed");
  }
}
