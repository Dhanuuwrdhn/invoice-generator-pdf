# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Freelancers and consultants in Indonesia who bill clients, usually companies, for project work. They issue a formal invoice per payment stage (down payment, progress, termin I–V, final) and send it as a PDF. Anyone can register. An admin (the owner) tops up tokens manually.

## Product Purpose

The goal (confirmed 2026-12-05): a tidy, professional invoice PDF, ready in minutes, without Word or Excel. It covers line items, discount, PPN, the total in words (terbilang), payment instructions and a signature block. Invoices are saved so they can be edited and downloaded again. Success: a user fills the form once, reuses their defaults and templates, and sends a PDF the client accepts without questions.

## Positioning

Speed to a tidy result: fill one form, get a PDF that already looks professional. Indonesian details (termin, PPN, SPK/PO, terbilang) come built in, so nothing needs fixing afterwards. Terbilang is a detail, not the headline.

## Operating Context

- The user works at a desk, often with the client's PO or SPK open, and copies numbers into the form.
- The PDF goes to a client's finance or procurement team, often printed on A4 and signed or stamped.
- Accounts: register, email verification, login, password reset. Sessions last 30 days.
- Tokens: +10 after email verification. A new invoice costs 1 token. Edits 1–5 are free; every 6th saved edit costs 1. Re-downloads without changes are free. Balance never goes below 0. No payment gateway: top-up is manual by the admin.
- Admin page: list users and top up tokens.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4, @react-pdf/renderer v4, PostgreSQL (Drizzle). Deployed by Docker on the bornworks VPS at invoice.bornworks.biz.id.
- Routes: `/` landing, `/login`, `/register`, `/forgot`, `/reset`, `/verify`, `/invoices`, `/invoices/new`, `/invoices/[id]`, `/settings`, `/admin`, `/generator`.
- PDF customisation the user keeps: font (Caladea, Lato, Montserrat), accent colour (7 presets), and an uploaded logo. A PDF layout redesign changes old invoices when they are downloaded again.
- PDF content is in Indonesian (labels, terbilang). The PDF language does not follow the UI language.
- UI language: English and Indonesian with a toggle (decided 2026-12-05).
- Out of scope: payment gateway, OAuth login, recurring billing.

## Brand Commitments

- Product name used today: "InvoicePDF" / "INVOICE·PDF", site name "InvoicePDF by bornworks". Mail sender "Bornworks Invoice".
- Its own visual identity, separate from the bornworks.biz.id landing (decided 2026-12-05).

## Evidence on Hand

- Real product facts only: 10 free tokens, token rules above, 3 fonts, 7 colours, logo upload, saved templates, invoice history.
- No user counts, testimonials, customer logos or reviews exist. Do not invent them.

## Product Principles

1. The PDF is the product. The web UI exists to produce a correct PDF fast.
2. Numbers are never ambiguous: amounts, totals and terbilang always agree.
3. Show the token cost before the user spends a token.
4. The user's brand (logo, colour, font) leads on the PDF, not ours.
