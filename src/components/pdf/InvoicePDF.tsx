import React from 'react';
import path from 'path';
import { Document, Page, View, Text, Font, Image } from '@react-pdf/renderer';
import { InvoiceData, InvoiceItem, FontChoice } from '@/types/invoice';
import { formatCurrency, calcSubtotal, calcTax, calcTotal } from '@/lib/format';
import { numberToWords } from '@/lib/terbilang';

const fontsDir = path.join(process.cwd(), 'public', 'fonts');

Font.register({
  family: 'Caladea',
  fonts: [
    { src: path.join(fontsDir, 'caladea-regular.ttf'), fontWeight: 'normal', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'caladea-bold.ttf'), fontWeight: 'bold', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'caladea-italic.ttf'), fontWeight: 'normal', fontStyle: 'italic' },
    { src: path.join(fontsDir, 'caladea-bold-italic.ttf'), fontWeight: 'bold', fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'Lato',
  fonts: [
    { src: path.join(fontsDir, 'lato-regular.ttf'), fontWeight: 'normal', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'lato-bold.ttf'), fontWeight: 'bold', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'lato-italic.ttf'), fontWeight: 'normal', fontStyle: 'italic' },
    { src: path.join(fontsDir, 'lato-bold-italic.ttf'), fontWeight: 'bold', fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'Montserrat',
  fonts: [
    { src: path.join(fontsDir, 'montserrat-regular.ttf'), fontWeight: 'normal', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'montserrat-bold.ttf'), fontWeight: 'bold', fontStyle: 'normal' },
    { src: path.join(fontsDir, 'montserrat-italic.ttf'), fontWeight: 'normal', fontStyle: 'italic' },
    { src: path.join(fontsDir, 'montserrat-bold-italic.ttf'), fontWeight: 'bold', fontStyle: 'italic' },
  ],
});

// Kuitansi Karbon on paper: the user's colour prints the form (rules, labels, boxes);
// everything filled in is near-black so the document stays sober for finance teams.
const INK    = '#1A1A1A';
const SOFT   = '#55534F';
const FAINT  = '#8A8580';
const RULE   = '#D9D4CC';
const WHITE  = '#FFFFFF';

const CW = 493; // content width: A4 595pt minus 51pt margins

function buildStyles(f: FontChoice, primary: string) {
  const B = { fontFamily: f, fontWeight: 'bold' } as const;
  const label = { ...B, fontSize: 7, color: primary, letterSpacing: 1.1 } as const;
  return {
    page:       { fontFamily: f, fontStyle: 'normal' as const, paddingHorizontal: 51, paddingTop: 42, paddingBottom: 48, fontSize: 9, color: INK, backgroundColor: WHITE },
    // header
    headerRow:  { flexDirection: 'row' as const, justifyContent: 'space-between' as const, alignItems: 'flex-end' as const },
    hLeft:      { width: CW * 0.58 },
    hRight:     { width: CW * 0.42, alignItems: 'flex-end' as const },
    logo:       { height: 38, maxWidth: 150, objectFit: 'contain' as const, marginBottom: 8 },
    senderName: { ...B, fontSize: 13, color: INK, marginBottom: 2 },
    senderTitle:{ fontFamily: f, fontSize: 8.5, color: SOFT, marginBottom: 2 },
    senderCtc:  { fontFamily: f, fontSize: 8, color: SOFT, marginBottom: 1 },
    invTitle:   { ...B, fontSize: 26, color: primary, letterSpacing: 3, marginBottom: 2 },
    invNo:      { ...B, fontSize: 9.5, color: INK, marginBottom: 5 },
    typeBox:    { borderWidth: 1, borderColor: primary, paddingHorizontal: 7, paddingVertical: 2.5 },
    typeText:   { ...B, fontSize: 7.5, color: primary, letterSpacing: 1 },
    // the printed double rule
    rule1:      { borderBottomWidth: 1.6, borderBottomColor: primary, marginTop: 10 },
    rule2:      { borderBottomWidth: 0.5, borderBottomColor: primary, marginTop: 1.6, marginBottom: 14 },
    // bill + meta
    billMetaRow:{ flexDirection: 'row' as const, marginBottom: 16 },
    billBlock:  { width: CW * 0.52, paddingRight: 22 },
    metaBlock:  { width: CW * 0.48 },
    blockLabel: { ...label, marginBottom: 5 },
    clientCo:   { ...B, fontSize: 10.5, color: INK, marginBottom: 2 },
    clientDtl:  { fontFamily: f, fontSize: 8.5, color: SOFT, marginBottom: 1.5, lineHeight: 1.35 },
    metaRow:    { flexDirection: 'row' as const, borderBottomWidth: 0.6, borderBottomColor: primary, borderBottomStyle: 'dotted' as const, paddingVertical: 3.5 },
    metaLbl:    { ...label, width: 78, paddingTop: 1 },
    metaVal:    { ...B, fontSize: 9, color: INK, flex: 1, textAlign: 'right' as const },
    // table
    tHdr:       { flexDirection: 'row' as const, borderTopWidth: 1.6, borderTopColor: primary, borderBottomWidth: 0.6, borderBottomColor: primary, paddingVertical: 6, paddingHorizontal: 4 },
    tRow:       { flexDirection: 'row' as const, paddingVertical: 7, paddingHorizontal: 4, borderBottomWidth: 0.5, borderBottomColor: RULE },
    colNo:      { width: CW * 0.05 },
    colDesc:    { width: CW * 0.49 },
    colQty:     { width: CW * 0.08 },
    colUnit:    { width: CW * 0.10 },
    colPrice:   { width: CW * 0.14 },
    colAmt:     { width: CW * 0.14 },
    thL:        { ...label },
    thC:        { ...label, textAlign: 'center' as const },
    thR:        { ...label, textAlign: 'right' as const },
    tdBold:     { ...B, fontSize: 9, color: INK, marginBottom: 2 },
    tdSub:      { fontFamily: f, fontSize: 7.8, color: SOFT, lineHeight: 1.25, marginBottom: 1 },
    tdC:        { fontFamily: f, fontSize: 9, color: INK, textAlign: 'center' as const },
    tdGC:       { fontFamily: f, fontSize: 9, color: FAINT, textAlign: 'center' as const },
    tdR:        { fontFamily: f, fontSize: 9, color: INK, textAlign: 'right' as const },
    // words + totals
    sumRow:     { flexDirection: 'row' as const, marginTop: 14, justifyContent: 'space-between' as const },
    wordsBlock: { width: CW * 0.52 },
    wordsTxt:   { fontFamily: f, fontStyle: 'italic' as const, fontSize: 9.5, color: INK, lineHeight: 1.5, borderBottomWidth: 0.6, borderBottomColor: primary, borderBottomStyle: 'dotted' as const, paddingBottom: 3 },
    totBlock:   { width: CW * 0.42 },
    totRow:     { flexDirection: 'row' as const, justifyContent: 'space-between' as const, paddingVertical: 3 },
    totLbl:     { fontFamily: f, fontSize: 9, color: SOFT },
    totVal:     { fontFamily: f, fontSize: 9, color: INK },
    totBox:     { marginTop: 6, borderWidth: 1.4, borderColor: primary, paddingHorizontal: 10, paddingVertical: 7 },
    totBoxLbl:  { ...label, marginBottom: 2 },
    totBoxVal:  { ...B, fontSize: 16, color: INK, textAlign: 'right' as const },
    // payment + sig
    paySigRow:  { flexDirection: 'row' as const, marginTop: 24, justifyContent: 'space-between' as const },
    payBlock:   { width: CW * 0.55 },
    sigBlock:   { width: CW * 0.36, alignItems: 'center' as const },
    payIntro:   { fontFamily: f, fontSize: 8.5, color: SOFT, marginBottom: 5 },
    payRow:     { flexDirection: 'row' as const, marginBottom: 3 },
    payLbl:     { fontFamily: f, fontSize: 8.5, color: SOFT, width: 76 },
    payVal:     { ...B, fontSize: 9, color: INK, flex: 1 },
    sigLbl:     { fontFamily: f, fontSize: 8.5, color: SOFT, textAlign: 'center' as const },
    sigSpace:   { height: 46, width: '100%', borderBottomWidth: 0.8, borderBottomColor: INK, marginBottom: 4 },
    sigName:    { ...B, fontSize: 10, color: INK, textAlign: 'center' as const, marginBottom: 1 },
    sigTitle:   { fontFamily: f, fontSize: 8, color: SOFT, textAlign: 'center' as const },
    // footer
    footer:     { position: 'absolute' as const, left: 51, right: 51, bottom: 26, borderTopWidth: 0.5, borderTopColor: primary, paddingTop: 6 },
    footerTxt:  { fontFamily: f, fontSize: 7.5, color: FAINT, lineHeight: 1.45 },
  };
}

function itemAmt(item: InvoiceItem) { return item.qty * item.price; }

export function InvoicePDF({ data, logo }: { data: InvoiceData; logo?: { data: Buffer; format: 'png' | 'jpg' } | null }) {
  const s = buildStyles(data.fontFamily || 'Caladea', data.primaryColor || '#1A3A5C');
  const subtotal = calcSubtotal(data.items);
  const taxAmt   = calcTax(subtotal, data.discount, data.taxRate);
  const total    = calcTotal(subtotal, data.discount, taxAmt);
  const contact  = [data.senderPhone, data.senderEmail].filter(Boolean).join('  ·  ');

  return (
    <Document title={`Invoice ${data.invoiceNumber}`}>
      <Page size="A4" style={s.page}>

        {/* 1. HEADER */}
        <View style={s.headerRow}>
          <View style={s.hLeft}>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- @react-pdf Image has no alt prop */}
            {logo ? <Image src={logo} style={s.logo} /> : null}
            <Text style={s.senderName}>{data.senderName}</Text>
            {data.senderTitle ? <Text style={s.senderTitle}>{data.senderTitle}</Text> : null}
            {data.senderLocation ? <Text style={s.senderCtc}>{data.senderLocation}</Text> : null}
            {contact ? <Text style={s.senderCtc}>{contact}</Text> : null}
          </View>
          <View style={s.hRight}>
            <Text style={s.invTitle}>INVOICE</Text>
            <Text style={s.invNo}>No. {data.invoiceNumber}</Text>
            {data.invoiceType ? (
              <View style={s.typeBox}><Text style={s.typeText}>{data.invoiceType}</Text></View>
            ) : null}
          </View>
        </View>
        <View style={s.rule1} />
        <View style={s.rule2} />

        {/* 2. BILL TO + META */}
        <View style={s.billMetaRow}>
          <View style={s.billBlock}>
            <Text style={s.blockLabel}>DITAGIHKAN KEPADA</Text>
            <Text style={s.clientCo}>{data.clientCompany}</Text>
            {data.clientPIC ? (
              <Text style={s.clientDtl}>{data.clientPIC}{data.clientRole ? ` — ${data.clientRole}` : ''}</Text>
            ) : null}
            {data.clientAddress ? <Text style={s.clientDtl}>{data.clientAddress}</Text> : null}
            {data.clientEmail   ? <Text style={s.clientDtl}>{data.clientEmail}</Text>   : null}
          </View>
          <View style={s.metaBlock}>
            <MetaRow s={s} label="NO. INVOICE"  value={data.invoiceNumber} />
            {data.poRef ? <MetaRow s={s} label="REF. PO/WO" value={data.poRef} /> : null}
            <MetaRow s={s} label="TANGGAL" value={data.invoiceDate} />
            <MetaRow s={s} label="JATUH TEMPO"  value={data.dueDate} />
          </View>
        </View>

        {/* 3. ITEMS TABLE */}
        <View>
          <View style={s.tHdr} fixed>
            <View style={s.colNo}>   <Text style={s.thC}>NO</Text></View>
            <View style={s.colDesc}> <Text style={s.thL}>DESKRIPSI LAYANAN</Text></View>
            <View style={s.colQty}>  <Text style={s.thC}>QTY</Text></View>
            <View style={s.colUnit}> <Text style={s.thC}>SATUAN</Text></View>
            <View style={s.colPrice}><Text style={s.thR}>HARGA (RP)</Text></View>
            <View style={s.colAmt}>  <Text style={s.thR}>JUMLAH (RP)</Text></View>
          </View>
          {data.items.map((item, i) => (
            <View key={item.id} style={s.tRow} wrap={false}>
              <View style={s.colNo}>   <Text style={s.tdGC}>{i + 1}</Text></View>
              <View style={s.colDesc}>
                <Text style={s.tdBold}>{item.description}</Text>
                {item.subDescription ? <Text style={s.tdSub}>{item.subDescription}</Text> : null}
                {item.spkRef         ? <Text style={s.tdSub}>{item.spkRef}</Text>         : null}
              </View>
              <View style={s.colQty}>  <Text style={s.tdC}>{item.qty}</Text></View>
              <View style={s.colUnit}> <Text style={s.tdC}>{item.unit}</Text></View>
              <View style={s.colPrice}><Text style={s.tdR}>{formatCurrency(item.price)}</Text></View>
              <View style={s.colAmt}>  <Text style={s.tdR}>{formatCurrency(itemAmt(item))}</Text></View>
            </View>
          ))}
        </View>

        {/* 4. WORDS + TOTALS */}
        <View style={s.sumRow} wrap={false}>
          <View style={s.wordsBlock}>
            <Text style={s.blockLabel}>TERBILANG</Text>
            <Text style={s.wordsTxt}>{numberToWords(total)}</Text>
          </View>
          <View style={s.totBlock}>
            <View style={s.totRow}><Text style={s.totLbl}>Subtotal</Text><Text style={s.totVal}>Rp {formatCurrency(subtotal)}</Text></View>
            <View style={s.totRow}><Text style={s.totLbl}>Diskon</Text><Text style={s.totVal}>Rp {formatCurrency(data.discount)}</Text></View>
            <View style={s.totRow}><Text style={s.totLbl}>Pajak ({data.taxRate}%)</Text><Text style={s.totVal}>Rp {formatCurrency(taxAmt)}</Text></View>
            <View style={s.totBox}>
              <Text style={s.totBoxLbl}>TOTAL TAGIHAN</Text>
              <Text style={s.totBoxVal}>Rp {formatCurrency(total)}</Text>
            </View>
          </View>
        </View>

        {/* 5. PAYMENT + SIGNATURE */}
        <View style={s.paySigRow} wrap={false}>
          <View style={s.payBlock}>
            <Text style={s.blockLabel}>INSTRUKSI PEMBAYARAN</Text>
            <Text style={s.payIntro}>Mohon lakukan transfer pembayaran ke rekening berikut:</Text>
            <View style={s.payRow}><Text style={s.payLbl}>Nama Bank</Text><Text style={s.payVal}>{data.bankName}</Text></View>
            <View style={s.payRow}><Text style={s.payLbl}>No. Rekening</Text><Text style={s.payVal}>{data.accountNumber}</Text></View>
            <View style={s.payRow}><Text style={s.payLbl}>Atas Nama</Text><Text style={s.payVal}>{data.accountHolder || data.senderName}</Text></View>
          </View>
          <View style={s.sigBlock}>
            <Text style={s.sigLbl}>Hormat kami,</Text>
            <View style={s.sigSpace} />
            <Text style={s.sigName}>{data.senderName}</Text>
            {data.senderTitle ? <Text style={s.sigTitle}>{data.senderTitle}</Text> : null}
          </View>
        </View>

        {/* 6. FOOTER */}
        <View style={s.footer} fixed>
          <Text style={s.footerTxt}>
            Terima kasih atas kepercayaan dan kerja sama Anda. Pertanyaan tentang invoice ini dapat disampaikan melalui
            {data.senderPhone ? ` ${data.senderPhone}` : ''}{data.senderPhone && data.senderEmail ? ' atau' : ''}{data.senderEmail ? ` ${data.senderEmail}` : ''}.
          </Text>
        </View>

      </Page>
    </Document>
  );
}

function MetaRow({ s, label, value }: { s: ReturnType<typeof buildStyles>; label: string; value: string }) {
  return (
    <View style={s.metaRow}>
      <Text style={s.metaLbl}>{label}</Text>
      <Text style={s.metaVal}>{value}</Text>
    </View>
  );
}
