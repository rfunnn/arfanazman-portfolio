import { ImageResponse } from 'next/og'

export const alt = 'Arfan Azman — Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0d0d0d',
          padding: '80px',
          fontFamily: 'monospace',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '700px',
            height: '700px',
            background:
              'radial-gradient(ellipse, rgba(200,255,65,0.18) 0%, transparent 60%)',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              background: '#c8ff41',
            }}
          />
          <div style={{ color: '#a0a0a0', fontSize: '28px', letterSpacing: '4px' }}>
            arfanazman.my
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              color: '#f0f0f0',
              fontSize: '110px',
              fontWeight: 800,
              letterSpacing: '-3px',
              lineHeight: 1,
            }}
          >
            Arfan Azman
          </div>
          <div
            style={{
              color: '#c8ff41',
              fontSize: '44px',
              fontWeight: 600,
              marginTop: '24px',
            }}
          >
            Full Stack Developer
          </div>
        </div>

        <div style={{ color: '#5a5a5a', fontSize: '26px', display: 'flex' }}>
          5+ years · Enterprise systems · IoT · Scalable web apps · Malaysia
        </div>
      </div>
    ),
    { ...size },
  )
}
