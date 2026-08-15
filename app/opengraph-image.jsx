import { ImageResponse } from 'next/og';
import { site } from '@/data/site';

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Social share card, generated at build/request time so it always matches the
 * data in data/site.js — no static image to keep in sync.
 */
export default function OpenGraphImage() {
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
          backgroundImage:
            'radial-gradient(circle at 82% 12%, rgba(57,135,229,0.28), transparent 55%)',
          padding: '72px',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: '#3987e5',
            }}
          />
          <div style={{ fontSize: 26, color: '#c3c2b7', letterSpacing: 2 }}>
            PORTFOLIO
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 40, color: '#3987e5' }}>
            {site.role}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 26,
              color: '#c3c2b7',
              maxWidth: 900,
            }}
          >
            React · Next.js · WordPress · Tailwind CSS
          </div>
        </div>

        <div style={{ display: 'flex', gap: 32, fontSize: 24, color: '#898781' }}>
          <div style={{ display: 'flex' }}>{site.location}</div>
          <div style={{ display: 'flex' }}>·</div>
          <div style={{ display: 'flex' }}>{site.email}</div>
        </div>
      </div>
    ),
    size
  );
}
