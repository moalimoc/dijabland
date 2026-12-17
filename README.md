# DijaBland

Trilingual site for the painter DijaBland: French (default), English, and Arabic. Oil paintings are listed with prices. Visitors inquire; the site does not take payment.

Sample paintings and the about and studio texts are placeholders until real photos, titles, sizes, years, prices, and a biography are added. Paintings live in `lib/paintings.ts`. Images live in `public/paintings/`.

## Inquiry email

Set both variables to send inquiries with Resend:

- `CONTACT_EMAIL` — the address that receives inquiries
- `RESEND_API_KEY` — a Resend API key

If either is missing, the form still accepts the message and records it in the server log. It does not claim that an email was sent.

## Scripts

```bash
npm install
npm run dev
npm run build
```
