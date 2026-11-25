import type { CSSProperties, ReactNode } from 'react'
import { AbsoluteFill, Img } from 'remotion'
import { BRAND } from '../../scenes'
import logoWhite from '../../assets/aiscripto-logo-white.png'
import dashboard from '../../assets/thumb/dashboard.png'

/**
 * Professional thumbnails / covers (rendered as stills):
 *   thumb-16x9     1280x720   YouTube thumbnail, LinkedIn/Facebook/X video cover
 *   thumb-16x9-b   1280x720   A/B variant (problem hook) for YouTube "Test & Compare"
 *   thumb-4x5      1080x1350  Instagram/Facebook/LinkedIn/Threads feed cover
 *   thumb-9x16     1080x1920  TikTok, Reels, Shorts, Pinterest, Stories cover
 * Key content stays inside the centre 3:4 area that profile grids crop to.
 */
const font = "Inter, 'Segoe UI', -apple-system, BlinkMacSystemFont, Arial, sans-serif"
const YELLOW = '#FACC15'
const ORANGE = '#F97316'

function Background({ children }: { children: ReactNode }) {
  return (
    <AbsoluteFill style={{ fontFamily: font, color: 'white', overflow: 'hidden',
      background: `radial-gradient(60% 55% at 85% 35%, rgba(56,189,248,.35), transparent 70%),
                   radial-gradient(45% 45% at 8% 95%, rgba(76,186,171,.30), transparent 70%),
                   linear-gradient(135deg, #07062b 0%, #0f0a6b 38%, ${BRAND.primary} 62%, ${BRAND.blue} 100%)` }}>
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.09) 2px, transparent 2px)', backgroundSize: '36px 36px',
        maskImage: 'linear-gradient(120deg, transparent 20%, black 80%)' }} />
      {children}
    </AbsoluteFill>
  )
}

function LiveBadge({ size }: { size: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.45, padding: `${size * 0.42}px ${size * 0.9}px`, borderRadius: 999,
      background: '#E11D48', fontSize: size, fontWeight: 900, letterSpacing: size * 0.12, boxShadow: `0 ${size * 0.3}px ${size}px rgba(225,29,72,.45)` }}>
      <span style={{ width: size * 0.55, height: size * 0.55, borderRadius: '50%', background: 'white' }} />
      LIVE DEMO
    </span>
  )
}

/** Dashboard screenshot in a browser frame, tilted in 3D. */
function DashboardCard({ width, rotate = -14, style }: { width: number; rotate?: number; style?: CSSProperties }) {
  const r = width / 60
  return (
    <div style={{ position: 'absolute', width, transform: `perspective(${width * 2.2}px) rotateY(${rotate}deg) rotateX(4deg)`, transformOrigin: 'left center', ...style }}>
      <div style={{ borderRadius: r, overflow: 'hidden', background: '#fff', boxShadow: `0 ${r * 3}px ${r * 8}px rgba(2,6,23,.55), 0 0 0 ${r * 0.25}px rgba(255,255,255,.35)` }}>
        <div style={{ height: r * 2.2, background: '#e2e8f0', display: 'flex', alignItems: 'center', gap: r * 0.6, paddingLeft: r }}>
          {['#f87171', '#fbbf24', '#34d399'].map((c) => <span key={c} style={{ width: r * 0.8, height: r * 0.8, borderRadius: '50%', background: c }} />)}
        </div>
        <Img src={dashboard} style={{ width: '100%', display: 'block' }} />
      </div>
    </div>
  )
}

/** Vector chat + lead-captured cards (crisp at any size). */
function ChatStack({ scale, style }: { scale: number; style?: CSSProperties }) {
  const s = scale
  const card: CSSProperties = { borderRadius: 18 * s, boxShadow: `0 ${14 * s}px ${36 * s}px rgba(2,6,23,.45)`, fontWeight: 600 }
  return (
    <div style={{ position: 'absolute', width: 430 * s, display: 'flex', flexDirection: 'column', gap: 14 * s, ...style }}>
      <div style={{ ...card, alignSelf: 'flex-end', maxWidth: 380 * s, background: ORANGE, padding: `${14 * s}px ${18 * s}px`, fontSize: 21 * s, lineHeight: 1.3, borderBottomRightRadius: 4 * s }}>
        Our AC stopped cooling 😰 Can someone come today?
      </div>
      <div style={{ ...card, maxWidth: 390 * s, background: 'white', color: '#0f172a', padding: `${14 * s}px ${18 * s}px`, fontSize: 21 * s, lineHeight: 1.3, borderBottomLeftRadius: 4 * s }}>
        <span style={{ color: '#0d9488', fontWeight: 800 }}>AI Assistant</span><br />
        Booked for today, 2-4 PM ✅
      </div>
      <div style={{ ...card, background: 'white', color: '#0f172a', padding: `${14 * s}px ${16 * s}px`, display: 'flex', alignItems: 'center', gap: 14 * s,
        border: `${3 * s}px solid #22c55e` }}>
        <span style={{ width: 52 * s, height: 52 * s, borderRadius: 14 * s, background: 'linear-gradient(135deg,#22c55e,#0d9488)', color: 'white',
          display: 'grid', placeItems: 'center', fontSize: 26 * s, fontWeight: 900 }}>✓</span>
        <span style={{ lineHeight: 1.25 }}>
          <span style={{ fontSize: 15 * s, fontWeight: 800, color: '#16a34a', letterSpacing: 1.5 * s }}>LEAD CAPTURED</span><br />
          <span style={{ fontSize: 21 * s, fontWeight: 800 }}>Mike Johnson · (972) 555-0147</span>
        </span>
      </div>
    </div>
  )
}

function Badge247({ size, style }: { size: number; style?: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', background: YELLOW, color: '#1e1b4b',
      display: 'grid', placeItems: 'center', textAlign: 'center', fontWeight: 900, transform: 'rotate(-10deg)',
      boxShadow: `0 ${size * 0.08}px ${size * 0.25}px rgba(0,0,0,.4)`, ...style }}>
      <div style={{ lineHeight: 0.9 }}>
        <div style={{ fontSize: size * 0.34 }}>24/7</div>
        <div style={{ fontSize: size * 0.12, letterSpacing: 1 }}>ALWAYS ON</div>
      </div>
    </div>
  )
}

const Hl = ({ children, color = YELLOW }: { children: ReactNode; color?: string }) => <span style={{ color }}>{children}</span>
const textShadow = '0 6px 24px rgba(2,6,23,.55)'

/** 16:9 main: "Never miss a lead again". */
export function Thumb16x9() {
  return (
    <Background>
      <DashboardCard width={680} style={{ left: 672, top: 130 }} />
      <ChatStack scale={0.96} style={{ left: 735, top: 318 }} />
      <Badge247 size={140} style={{ left: 1110, top: 30 }} />
      <AbsoluteFill style={{ padding: '44px 56px' }}>
        <Img src={logoWhite} style={{ height: 52, alignSelf: 'flex-start' }} />
        <div style={{ marginTop: 34 }}><LiveBadge size={24} /></div>
        <div style={{ marginTop: 22, fontSize: 96, fontWeight: 900, lineHeight: 0.96, letterSpacing: -3, textShadow, maxWidth: 600 }}>
          NEVER MISS<br />A <Hl>LEAD</Hl><br />AGAIN
        </div>
        <div style={{ marginTop: 26, fontSize: 30, fontWeight: 800, color: '#E0E7FF', textShadow }}>
          AI Voice &amp; Chatbot · <Hl color="#5EEAD4">Answers 24/7</Hl>
        </div>
      </AbsoluteFill>
    </Background>
  )
}

/** 16:9 variant B: problem hook, for YouTube A/B testing. */
export function Thumb16x9B() {
  return (
    <Background>
      <DashboardCard width={680} style={{ left: 672, top: 130 }} />
      <ChatStack scale={0.96} style={{ left: 735, top: 318 }} />
      <AbsoluteFill style={{ padding: '44px 56px' }}>
        <Img src={logoWhite} style={{ height: 52, alignSelf: 'flex-start' }} />
        <div style={{ marginTop: 40, fontSize: 40, fontWeight: 900, color: '#FDA4AF', textShadow }}>📵 MISSED CALL?</div>
        <div style={{ marginTop: 10, fontSize: 78, fontWeight: 900, lineHeight: 1, letterSpacing: -2.5, textShadow, maxWidth: 640 }}>
          STOP LOSING<br /><Hl>CUSTOMERS</Hl><br />TO VOICEMAIL
        </div>
        <div style={{ marginTop: 26 }}><LiveBadge size={24} /></div>
      </AbsoluteFill>
    </Background>
  )
}

/** 4:5 feed cover. */
export function Thumb4x5() {
  return (
    <Background>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 70, textAlign: 'center' }}>
        <Img src={logoWhite} style={{ height: 70 }} />
        <div style={{ marginTop: 34 }}><LiveBadge size={28} /></div>
        <div style={{ marginTop: 26, fontSize: 128, fontWeight: 900, lineHeight: 0.93, letterSpacing: -4, textShadow }}>
          NEVER MISS<br />A <Hl>LEAD</Hl> AGAIN
        </div>
        <div style={{ marginTop: 22, fontSize: 38, fontWeight: 800, color: '#E0E7FF', textShadow }}>
          AI Voice &amp; Chatbot · <Hl color="#5EEAD4">Answers 24/7</Hl>
        </div>
      </AbsoluteFill>
      <DashboardCard width={880} rotate={-10} style={{ left: 170, top: 660 }} />
      <ChatStack scale={1.18} style={{ left: 56, top: 700 }} />
      <Badge247 size={170} style={{ right: 46, top: 600 }} />
    </Background>
  )
}

/** 9:16 vertical cover: title and key visual kept in the centre 3:4 grid-crop area. */
export function Thumb9x16() {
  return (
    <Background>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 300, textAlign: 'center' }}>
        <Img src={logoWhite} style={{ height: 78 }} />
        <div style={{ marginTop: 36 }}><LiveBadge size={30} /></div>
        <div style={{ marginTop: 30, fontSize: 138, fontWeight: 900, lineHeight: 0.92, letterSpacing: -4, textShadow }}>
          NEVER<br />MISS A<br /><Hl>LEAD</Hl><br />AGAIN
        </div>
        <div style={{ marginTop: 26, fontSize: 40, fontWeight: 800, color: '#E0E7FF', textShadow }}>
          AI Voice &amp; Chatbot · <Hl color="#5EEAD4">24/7</Hl>
        </div>
      </AbsoluteFill>
      <DashboardCard width={900} rotate={-10} style={{ left: 160, top: 1250 }} />
      <ChatStack scale={1.3} style={{ left: 48, top: 1150 }} />
      <Badge247 size={180} style={{ right: 50, top: 1060 }} />
    </Background>
  )
}
