import { ImageResponse } from 'next/og';

export const alt = 'InvoicePDF — Invoice rapi, jadi dalam hitungan menit';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// One kuitansi leaf on the desk, carbon copies behind, same palette as the site.
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#E9E8E1', padding: 56, position: 'relative' }}>
        <div style={{ position: 'absolute', left: 72, top: 76, right: 40, bottom: 36, background: '#F3E39A', display: 'flex' }} />
        <div style={{ position: 'absolute', left: 64, top: 66, right: 48, bottom: 46, background: '#F3C8CE', display: 'flex' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', flex: 1, background: '#F7F7F2', borderTop: '14px solid #B0263A', padding: '44px 56px' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, color: '#B0263A', letterSpacing: 1 }}>
            INVOICE<span style={{ color: '#28307A' }}>·</span>PDF
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 40, fontSize: 76, fontWeight: 800, lineHeight: 1.02, color: '#B0263A', textTransform: 'uppercase' }}>
            <span>Invoice rapi,</span>
            <span>jadi dalam hitungan menit.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 'auto', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', fontSize: 28, color: '#5F5A57' }}>Termin · PPN · kop sendiri · 10 token gratis</div>
            <div style={{ display: 'flex', border: '4px solid #B0263A', padding: '8px 20px', fontSize: 40, fontWeight: 700, color: '#28307A' }}>
              Rp 24.500.000
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
