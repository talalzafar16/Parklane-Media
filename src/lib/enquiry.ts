export type Enquiry = {
  name: string
  phone: string
  email: string
}

const ENQUIRY_SUBJECT = 'Parklane Media website enquiry'

// Bots fill in every field; people never see this one.
export const HONEYPOT_FIELD = 'website'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s().-]{7,24}$/

export function parseEnquiry(input: unknown) {
  const body = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const text = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim() : '')

  const enquiry: Enquiry = { name: text('name'), phone: text('phone'), email: text('email') }
  const valid =
    enquiry.name.length >= 2 &&
    enquiry.name.length <= 120 &&
    PHONE_PATTERN.test(enquiry.phone) &&
    enquiry.email.length <= 254 &&
    EMAIL_PATTERN.test(enquiry.email)

  return { enquiry, valid, isSpam: text(HONEYPOT_FIELD) !== '' }
}

// Sent from the browser: Web3Forms blocks server-side calls on its free plan.
// The access key is public by design; it can only email the inbox it was created for.
export async function sendEnquiry(enquiry: Enquiry, accessKey: string) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: accessKey, subject: ENQUIRY_SUBJECT, ...enquiry }),
    signal: AbortSignal.timeout(15000),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result?.success) throw new Error(`Web3Forms responded ${response.status}`)
}

export function buildMailtoHref({ name, phone, email }: Enquiry, to: string) {
  const subject = encodeURIComponent(ENQUIRY_SUBJECT)
  const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}`)
  return `mailto:${to}?subject=${subject}&body=${body}`
}
