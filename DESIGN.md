---
name: InvoicePDF
description: A tidy Indonesian invoice PDF in minutes, filled in like one leaf of a carbon kuitansi book.
colors:
  print: "#B0263A"
  print-deep: "#8E1B2D"
  carbon: "#28307A"
  carbon-deep: "#1D235C"
  copy-pink: "#F3C8CE"
  copy-yellow: "#F3E39A"
  cover: "#5E1A24"
  leaf: "#F7F7F2"
  desk: "#E9E8E1"
  field: "#FFFFFF"
  ink: "#1C1A1B"
  muted: "#5F5A57"
  rule: "#DCD6CF"
  rule-strong: "#C4B9B0"
typography:
  display:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "0em"
  headline:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.1
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.08em"
  button:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "0.06em"
  figure:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    fontFeature: "tnum"
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
rounded:
  none: "0px"
spacing:
  field-x: "12px"
  field-y: "8px"
  section-pad: "20px"
  section-pad-lg: "28px"
  stack: "20px"
  band-y: "64px"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.print}"
    textColor: "{colors.leaf}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.print-deep}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.print}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  button-quiet-hover:
    backgroundColor: "{colors.copy-pink}"
  button-cover:
    backgroundColor: "{colors.copy-yellow}"
    textColor: "{colors.cover}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-cover-hover:
    backgroundColor: "{colors.leaf}"
  field-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.carbon}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  field-label:
    textColor: "{colors.print}"
    typography: "{typography.label}"
  token-chip:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
  form-section:
    backgroundColor: "{colors.leaf}"
    rounded: "{rounded.none}"
    padding: "{spacing.section-pad}"
  amount-box:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    typography: "{typography.figure}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
---

# Design System: InvoicePDF

## Overview

**Creative North Star: "Kuitansi Karbon"**

Every surface is a leaf torn from an Indonesian carbon receipt book lying on a desk. The book's form is printed in kuitansi red: the labels, the rules, the boxes, the headings, the primary action. Whatever the user writes on the form is carbon blue: their input values, totals, the token balance, the terbilang. That split (red = printed by the book, blue = written by you) is the whole system; it tells the user at a glance what is the product and what is theirs. The pink and yellow carbon copies peek out from under the top leaf, and the maroon book cover closes the landing page.

The world is square, flat and paper-honest. Corners are never rounded. Depth comes from stacked sheets offset behind a leaf and one soft, blue-tinted leaf shadow, not from cards and elevation tiers. Type is condensed and printed: Barlow Condensed uppercase for anything the book prints, Barlow for reading, Kalam handwriting only where a value is literally written in carbon on the landing leaf and the editor's terbilang line. Density is form-like: label above field, ruled sections, tabular figures.

The PDF is the product, and it plays the same game in the user's own colour: the user's accent prints the rules, labels and boxes, while every filled value stays near-black so the document reads sober to a finance team. The web world is ours; the PDF letterhead is theirs. The UI is bilingual (EN/ID toggle); the PDF stays Indonesian.

**Key Characteristics:**
- Two inks with fixed meaning: print red for the form, carbon blue for what the user fills in.
- Leaf (#F7F7F2) sheets on a desk (#E9E8E1) ground; pink and yellow copies offset 7px and 14px behind the hero leaf and the auth leaf.
- Square corners everywhere; borders, rules and dotted write-on lines do the structural work.
- Barlow Condensed uppercase as the printed voice; Kalam only for carbon-written demo values and terbilang.
- One motion: the terbilang writes itself in with an ink reveal.

## Colors

A two-ink printed form on off-white paper, with carbon-copy pastels and one dark cover cloth.

### Primary
- **Kuitansi Red** (print): the book's printed form ink. Headings, field labels, the 2px header rules and section top rules, the amount box, primary buttons, active nav underline, error text.
- **Deep Kuitansi Red** (print-deep): hover state of the primary button; error text on a pink alert.

### Secondary
- **Carbon Blue** (carbon): everything the user writes. Input text, caret, focus outline and focused border, totals and line amounts, the token balance chip, inline text links, success messages, the selected state in pickers.
- **Deep Carbon** (carbon-deep): text on selection highlight.

### Tertiary
- **Copy Pink** (copy-pink): the second sheet behind a leaf; selection background; hover wash on quiet buttons and menu rows (at 50%); error alert fill (at 60%); numerals on the cover band.
- **Copy Yellow** (copy-yellow): the third sheet behind a leaf; the one CTA fill on the maroon cover band.
- **Cover Maroon** (cover): the book's cloth cover, used once as the full-width closing band on the landing; text on the yellow cover CTA.

### Neutral
- **Leaf** (leaf): the paper of every sheet: the hero leaf, auth leaf, editor sections, summary card, app header, list and admin tables. Also button text on red.
- **Desk** (desk): page ground under every leaf; perforation holes are punched in this colour.
- **Field White** (field): input fills, a shade brighter than the leaf so writable boxes read as blank.
- **Ink** (ink): body copy and nav links at rest.
- **Muted** (muted): secondary copy, placeholders (italic), meta text, sign-out and cancel links.
- **Rule** (rule): hairline row dividers and the stub border.
- **Rule Strong** (rule-strong): input borders, dashed add/empty-state borders, feature-list dividers, scrollbars.

### Named Rules
**The Two Inks Rule.** Red is printed by the book, blue is written by the user. Never set a user value in red or a printed label in blue.

**The Cover Once Rule.** Cover maroon is a closing band, used once per page at most; it is not a surface for app screens.

**The Their Colour Rule.** On the PDF the user's chosen accent replaces kuitansi red for rules, labels and boxes; filled values stay near-black (#1A1A1A, secondary #55534F). Our red never appears on a user's PDF unless they pick it.

## Typography

**Display Font:** Barlow Condensed (with Barlow, sans-serif)
**Body Font:** Barlow (with ui-sans-serif, system-ui)
**Hand Font:** Kalam (with cursive)

**Character:** Barlow Condensed in heavy uppercase reads as the book's letterpress form; Barlow is a plain, legible reading face; Kalam is a ballpoint hand that appears only where something is written on the leaf.

### Hierarchy
- **Display** (800, clamp(2.4rem, 5.2vw, 4.4rem), 0.92, uppercase): the leaf header h1 on the landing, red.
- **Headline** (800, 2.25rem to 3rem, uppercase): landing section heads and page titles on Invoices and Admin (2.25rem, leading none).
- **Title** (800, 1.5rem, uppercase): editor section heads ("KOP", "DARI") and the summary card head, red.
- **Body** (400, 17px, 1.625): landing reading copy; 15px for app copy, list rows and helper text. Keep lead copy near 52ch.
- **Label** (600, 11 to 15px, 0.08em, uppercase): the printed field label. 12px for form fields, 13px for landing line labels and nav, 11px for stub and small captions.
- **Button** (700, 14 to 18px, 0.06em, uppercase): every action, condensed.
- **Figure** (700 to 800, condensed, tabular): money in carbon: line amounts (1.125rem), the total (1.875rem), the token chip.
- **Hand** (400/700, 1.125rem to 2.25rem): Kalam for carbon-written values on the landing leaf (the amount at 700, 2.25rem) and the terbilang line in the editor summary (15px).

### Named Rules
**The Printed Caps Rule.** Anything the book prints (labels, headings, buttons, nav) is Barlow Condensed uppercase. Reading copy is never uppercase.

**The Carbon Hand Rule.** Kalam is only for values written in carbon on a leaf: the landing demo inputs and the terbilang line. Never for headings, labels, buttons or app form inputs.

**The Their Fonts Rule.** Caladea, Lato and Montserrat are the user's PDF fonts. In the web UI they appear only as live preview: the StylePicker "Aa" swatches and the editor's field values. They are not the site's voice.

**The Tabular Money Rule.** Every amount, total and token count uses tabular figures.

## Layout

A centred container of 72rem (max-w-6xl) for landing, nav and editor; list and admin pages narrow to 64rem (max-w-5xl). Horizontal padding is 20px on mobile and 32px from sm on the landing, 16px in the app.

The landing hero is a single leaf spanning the container: a 13rem stub column, a 1rem perforation, then the form side. Printed lines sit on a 10rem label column with the value on a dotted write-on line; on mobile the label stacks above. The stub and perforation hide below md. Landing sections breathe at 64px vertical; the feature list is a ruled definition grid (1, 2, 3 columns) under a 2px red rule.

The editor is two columns from lg: stacked form sections and a 20rem sticky summary (top 80px). Form sections are leaf panels with a 2px red top rule and 20 to 28px padding; fields sit in a two-column grid with 16px gaps, label above field; line items use a 6-column grid. A sticky slim header (56px) holds back link, invoice title and, below lg, the generate button.

Auth pages centre one 28rem leaf. App pages share a leaf-coloured header with a 2px red bottom rule.

## Elevation & Depth

Flat paper with one shadow. Depth is made by sheets: the pink copy offset 7px and the yellow copy offset 14px (rotated 0.4deg) under the hero leaf and the auth leaf. Everything else is flat and separated by rules.

### Shadow Vocabulary
- **Leaf shadow** (`box-shadow: 0 18px 40px -24px rgba(40,48,122,0.45)`): the one soft, carbon-tinted shadow under a lifted leaf: hero leaf, auth leaf, editor summary card.
- **Menu shadow** (`box-shadow: 0 12px 30px -16px rgba(40,48,122,0.5)`): the template dropdown, the only floating layer.

### Named Rules
**The Sheets Not Cards Rule.** Lift is shown by carbon copies under a leaf and the single leaf shadow. No elevation tiers, no hard offset shadows, no shadowed cards in lists.

## Shapes

Square everywhere: radius 0 on leaves, buttons, inputs, chips, swatches and menus. Structure is drawn with lines from the kuitansi form:

- **Printed rules:** 2px red rules under the leaf header, atop editor sections and tables, under the app header; a 6px red top edge on the auth leaf and summary card.
- **Write-on line:** a dotted red rule (0.9px dots every 6px) under each written value; the editor's line amount uses a dotted red bottom border.
- **Boxed figure:** the amount and the total sit in a 2px red box.
- **Perforation:** a column of desk-coloured holes (3px radius, every 14px) between stub and leaf.
- **Guilloche rosette:** an SVG of overlapping rotated ellipses in red at 35%, marking the signature corner beside the primary action.
- **Dashed border:** rule-strong dashes mark "add" and empty states (add item, empty invoice list, custom colour).

## Components

### Buttons
Printed and decisive: condensed uppercase on a square block.
- **Shape:** square (0px).
- **Primary:** kuitansi red fill, leaf text, 10px 20px; 12px 28px at 18px type for the hero and summary actions; full width in auth forms and the summary card. Disabled: 60% opacity, wait cursor.
- **Hover / Focus:** fill deepens to print-deep; focus is the global 2px carbon outline, 2px offset.
- **Quiet:** 1px red border, red text, transparent; hover washes copy-pink at 50%. Used for Register in the landing nav and the template menu trigger.
- **Cover CTA:** copy-yellow fill with maroon text on the cover band; hover turns leaf.
- **Text actions:** carbon underlined links for secondary actions ("Save as template", "Create account"); muted text links turning red on hover for cancel, sign-out, back.

### Chips
- **Token balance:** 1px carbon border, carbon condensed uppercase tabular count, square, in the app header.
- **Language toggle:** "ID / EN" in printed caps; the active language in red, the other muted, slash in rule-strong.

### Cards / Containers
- **Corner Style:** square.
- **Background:** leaf on desk.
- **Shadow Strategy:** flat, except the leaf shadow on the hero leaf, auth leaf and summary card (see Elevation).
- **Border:** a 2px red top rule (editor sections, list and admin tables) or a 6px red top edge (auth leaf, summary card).
- **Internal Padding:** 20px, 28px from sm; list rows 12px 16px divided by rule hairlines.

### Inputs / Fields
- **Style:** field white fill, 1px rule-strong border, square, 8px 12px, 15px carbon text; placeholders muted italic. Label above in printed red caps at 12px.
- **Focus:** border turns carbon, no glow; caret is carbon.
- **Live font:** in the editor, field values render in the user's chosen PDF font as a live preview.
- **Error:** feedback below in red 14px medium (role alert); success in carbon. Editor errors sit in a red-bordered pink box with print-deep text.
- **Landing write-ons:** borderless transparent inputs in Kalam carbon on a dotted red write-on line.

### Navigation
- **Landing:** wordmark left; language toggle, "Sign in" in printed caps ink turning red, and the quiet Register button right.
- **App header:** leaf bar with 2px red bottom rule; wordmark, then printed-caps links at 14px (ink at rest, red on hover); the active page is red with a 2px red underline. Token chip, email (md up), language toggle and sign-out sit right. Wraps on mobile.

### Wordmark
"INVOICE·PDF" in Barlow Condensed 800 uppercase, red, with the middle dot in carbon: the two inks in one mark.

### Kuitansi Leaf (signature)
The landing hero is a working kuitansi: stub with No., date, recipient and amount copied in carbon hand; perforation; the printed header as h1; lines "Billed to / Amount / In words / For payment of" as live inputs; the amount in a red box with a printed "Rp"; the terbilang writing itself in carbon (ink-in: clip-path reveal left to right, 0.7s, cubic-bezier(0.16, 1, 0.3, 1), keyed to the value; reduced motion shows it at once); "Sincerely," and the primary action at the signature spot over the guilloche rosette. Pink and yellow copies sit under it.

### Style Picker
The user's letterhead controls. Font choices are three square tiles showing "Aa" in that font; the selected tile gets a carbon border on white. Colour presets are seven 36px square swatches; the selected one scales to 110% with an ink border. A dashed "custom colour" tile wraps the native colour input, with the hex in tabular muted text.

### Summary Card
The editor's sticky total: leaf with 6px red top edge and the leaf shadow; muted/ink breakdown rows; the total in a 2px red box in carbon condensed 1.875rem; the terbilang in Kalam on a write-on line; the full-width primary action; the token cost note in muted 12px before the user spends.

## Do's and Don'ts

### Do:
- **Do** print every label, heading and action in Barlow Condensed uppercase red, and set every user-entered value in carbon blue.
- **Do** keep every corner square (0px) and draw structure with red rules, dotted write-on lines and red boxes.
- **Do** put lifted sheets on the desk ground with the pink (7px) and yellow (14px) copies beneath and the single leaf shadow `0 18px 40px -24px rgba(40,48,122,0.45)`.
- **Do** use tabular figures for every amount, total and token count.
- **Do** show the token cost next to the action that spends it.
- **Do** keep both EN and ID strings for every UI text; keep PDF text Indonesian.
- **Do** let the user's colour and font lead on the PDF: their colour prints rules, labels and boxes; values stay near-black.

### Don't:
- **Don't** round corners or use pill buttons; the kuitansi is square.
- **Don't** add shadows beyond the leaf shadow and the menu shadow, or stack shadowed cards.
- **Don't** use Kalam outside carbon-written leaf values and the terbilang line.
- **Don't** use Caladea, Lato or Montserrat as UI type; they exist only as PDF font previews.
- **Don't** set user values in red or printed labels in blue.
- **Don't** use cover maroon as an app surface or more than once on a page.
