import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ogImageAlt } from '@/data/seo';

// Applied to every route by the file convention; generated once at build.
export const dynamic = 'force-static';
export const alt = ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Brand palette (from src/styles/tokens.css).
const CREAM = '#faf6f0';
const TERRACOTTA = '#c87d5d';

// The illustrated backdrop (figure + brand rings on deep navy, right side left
// intentionally open for type). Embedded as a data URI at build time so the
// wordmark and title are composited over it in code — never baked into the art.
const backdrop = readFileSync(join(process.cwd(), 'public/art/og-backdrop.jpg'));
const backdropSrc = `data:image/jpeg;base64,${backdrop.toString('base64')}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ position: 'relative', display: 'flex', height: '100%', width: '100%' }}>
        <img
          src={backdropSrc}
          width={1200}
          height={630}
          style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }}
        />
        {/* Type block over the open right side of the backdrop. */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            height: '100%',
            width: 632,
            padding: '0 76px',
          }}
        >
          <div style={{ display: 'flex', height: 8, width: 96, background: TERRACOTTA, marginBottom: 30 }} />
          <div style={{ display: 'flex', fontSize: 112, fontWeight: 700, letterSpacing: '0.05em', color: CREAM, lineHeight: 1 }}>
            KYNDER
          </div>
          <div style={{ display: 'flex', marginTop: 26, fontSize: 40, color: CREAM, opacity: 0.92, lineHeight: 1.25 }}>
            Kind leadership is strong leadership.
          </div>
          <div style={{ display: 'flex', marginTop: 34, fontSize: 24, letterSpacing: '0.14em', color: TERRACOTTA }}>
            LEADERSHIP COACHING · DR. SHEREEN WILLIAMS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
