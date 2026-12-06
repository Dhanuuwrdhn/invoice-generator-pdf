---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/(app)/layout.tsx","src/components/InvoiceForm.tsx","src/components/pdf/InvoicePDF.tsx"]
---

# Surface brief: InvoicePDF (landing, auth, app, PDF)

## Scope
- Landing `/` (Persuade). Auth pages, invoices list, invoice editor, settings, admin (Operate). PDF invoice (document).
- Audience: Indonesian freelancers and consultants billing companies per termin.
- UI language: EN/ID toggle. PDF stays Indonesian.
- Keep: all functions, token rules and copy facts from PRODUCT.md; user PDF choices (font, colour, logo).

## Direction contract
THESIS: A tidy invoice in minutes: fill one kuitansi leaf and the PDF is done, no Word or Excel. Refuses the SaaS split hero with a floating invoice mock and feature cards.
OWN-WORLD: White leaf paper #F7F7F2, form lines and labels printed in kuitansi red #B0263A, filled values in carbon blue #28307A, pink #F3C8CE and yellow #F3E39A carbon copies peeking behind the leaf, maroon cover cloth #5E1A24 for the closing band. Barlow / Barlow Condensed for printed labels and UI, Kalam handwriting only for carbon-written demo values on the landing. Square leaf corners, perforated stub edge (SVG dots), dotted write-on lines, an SVG guilloche rosette in the signature corner. No shadows beyond one soft leaf shadow; no rounded cards.
STORY: Visitor sees a real kuitansi leaf, fills client, amount and purpose in seconds, sees how little it takes, and continues into the editor with those values to download a tidy PDF.
FIRST VIEWPORT: Nav printed on the book's top edge (wordmark, EN/ID, Masuk, Daftar). One leaf spanning ~11 columns: stub on the left (No., date) behind perforation; right side printed lines Sudah terima dari / Uang sejumlah Rp / Terbilang / Untuk pembayaran as working inputs; h1 printed as the leaf header; primary action "Buat invoice ini" at the signature spot beside the guilloche rosette. Pink and yellow copies offset behind the leaf.
FORM: Kuitansi Karbon, list position 1 (chosen as IMPECCABLE'S PICK over the roll). seed:5ab20d833c3fb0f9
SIGNATURE INTERACTION: terbilang writes itself in carbon as the amount is typed (same numberToWords as the PDF). Motion grammar: one ink-reveal on the terbilang line; reduced motion shows text at once.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
