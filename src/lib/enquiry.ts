export type Enquiry = {
  name: string
  company: string // optional: empty when left blank
  phone: string
  email: string
  message: string
}

export const MESSAGE_MAX_LENGTH = 1000

const ENQUIRY_SUBJECT = 'Parklane Media website enquiry'

// Bots fill in every field; people never see this one.
export const HONEYPOT_FIELD = 'website'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s().-]{7,24}$/

export function parseEnquiry(input: unknown) {
  const body = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const text = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim() : '')

  const enquiry: Enquiry = {
    name: text('name'),
    company: text('company'),
    phone: text('phone'),
    email: text('email'),
    message: text('message'),
  }
  const valid =
    enquiry.name.length >= 2 &&
    enquiry.name.length <= 120 &&
    enquiry.company.length <= 120 &&
    PHONE_PATTERN.test(enquiry.phone) &&
    enquiry.email.length <= 254 &&
    EMAIL_PATTERN.test(enquiry.email) &&
    enquiry.message.length > 0 &&
    enquiry.message.length <= MESSAGE_MAX_LENGTH

  return { enquiry, valid, isSpam: text(HONEYPOT_FIELD) !== '' }
}

// Sent from the browser: Web3Forms blocks server-side calls on its free plan.
// The access key is public by design; it can only email the inbox it was created for.
// Web3Forms lists the remaining fields in the email under these names, in this order;
// `email` must keep its name because it sets the reply-to address.
export async function sendEnquiry({ name, company, phone, email, message }: Enquiry, accessKey: string) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: 'Parklane Media Website',
      subject: `New website enquiry: ${name}${company ? ` (${company})` : ''}`,
      name,
      Company: company || 'Not provided',
      Phone: phone,
      email,
      Message: message,
    }),
    signal: AbortSignal.timeout(15000),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result?.success) throw new Error(`Web3Forms responded ${response.status}`)
}

export function buildMailtoHref({ name, company, phone, email, message }: Enquiry, to: string) {
  const subject = encodeURIComponent(ENQUIRY_SUBJECT)
  const companyLine = company ? `Company: ${company}\n` : ''
  const body = encodeURIComponent(`Name: ${name}\n${companyLine}Phone: ${phone}\nEmail: ${email}\n\n${message}`)
  return `mailto:${to}?subject=${subject}&body=${body}`
}
