import React, { useState, useEffect } from 'react'

const TARGET_HOURS = 23
const TARGET_MINUTES = 47
const TARGET_SECONDS = 12

function getInitialSeconds() {
  return TARGET_HOURS * 3600 + TARGET_MINUTES * 60 + TARGET_SECONDS
}

export function CountdownBanner() {
  const [seconds, setSeconds] = useState(getInitialSeconds)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (seconds <= 0 || dismissed) return
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [seconds, dismissed])

  if (dismissed) return null

  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div
      style={{
        background: 'linear-gradient(90deg, #0a0524 0%, #1a0545 30%, #0a0524 60%, #1a0050 100%)',
        backgroundSize: '200% 100%',
        animation: 'gradient-shift 6s ease infinite',
        borderBottom: '1px solid rgba(168, 85, 247, 0.3)',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        position: 'relative',
        flexWrap: 'wrap',
      }}
    >
      {/* Fire icon */}
      <span style={{ fontSize: '1rem' }}>🔥</span>

      <span style={{
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        fontSize: '0.85rem',
      }}>
        FLASH SALE — Extra 10% OFF on all packages!
      </span>

      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>|</span>

      <span style={{
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 500,
        color: 'var(--text-secondary)',
        fontSize: '0.82rem',
      }}>
        Ends in:
      </span>

      {/* Countdown */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {[pad(h), pad(m), pad(s)].map((val, i) => (
          <React.Fragment key={i}>
            <div
              style={{
                background: 'rgba(168, 85, 247, 0.15)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                borderRadius: '5px',
                padding: '2px 7px',
                fontFamily: 'Orbitron, monospace',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: '#a855f7',
                minWidth: '32px',
                textAlign: 'center',
                animation: 'countdown-tick 1s ease-in-out infinite',
                boxShadow: '0 0 10px rgba(168, 85, 247, 0.2)',
              }}
            >
              {val}
            </div>
            {i < 2 && (
              <span style={{ color: 'rgba(168, 85, 247, 0.6)', fontWeight: 700, fontSize: '0.9rem' }}>:</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>|</span>

      <span style={{
        fontFamily: 'Orbitron, monospace',
        fontWeight: 700,
        fontSize: '0.75rem',
        color: 'var(--blue-neon)',
        letterSpacing: '0.05em',
      }}>
        Use: BOOST20
      </span>

      {/* Close */}
      <button
        onClick={() => setDismissed(true)}
        style={{
          position: 'absolute',
          right: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          fontSize: '1rem',
          padding: '4px',
          lineHeight: 1,
        }}
      >
        ×
      </button>
    </div>
  )
}
