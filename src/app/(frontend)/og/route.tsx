import { ImageResponse } from 'next/og'
import { getSiteContent } from '@/lib/data'

const size = { width: 1200, height: 630 }

/** Fallback share image (1200x630) for any page without its own photo. Stable URL: /og */
export const revalidate = 3600

export async function GET() {
  const { company } = await getSiteContent()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #386b30 0%, #254321 55%, #16281a 100%)',
          color: '#fdfbf6',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: '#f8e8d4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 44,
            }}
          >
            🌴
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{company.name}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>
            Xơ dừa &amp; Mụn dừa chuẩn xuất khẩu
          </div>
          <div style={{ fontSize: 32, color: '#c1ddb6', maxWidth: 900 }}>{company.shortTagline}</div>
        </div>
        <div style={{ fontSize: 28, color: '#f0cea6' }}>{`Hotline ${company.hotline}`}</div>
      </div>
    ),
    size,
  )
}
