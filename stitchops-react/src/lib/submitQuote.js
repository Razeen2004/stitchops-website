/**
 * Hook point for the quote form.
 * Right now there is no backend, so this only simulates a request.
 * Replace the body with a real call (fetch to your API, Formspree, EmailJS …)
 * and keep returning a promise that rejects on failure.
 */
export async function submitQuote(payload) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (import.meta.env.DEV) console.info('[StitchOps] quote request (not sent anywhere yet):', payload)
  return { ok: true }
}
