import React, { useState, useEffect } from 'react'

const notifications = [
  { user: 'Ryder_X99', item: '1025 Diamonds', time: 'just now', server: 'India' },
  { user: 'ShadowBlazer', item: 'Starlight Pass', time: '1 min ago', server: 'India' },
  { user: 'QueenViperX', item: '514 Diamonds', time: '2 min ago', server: 'Bangladesh' },
  { user: 'AceKiller47', item: '2195 Diamonds', time: 'just now', server: 'India' },
  { user: 'NightRaider', item: 'Twilight Pass', time: '30s ago', server: 'Nepal' },
  { user: 'StormBreakerX', item: '706 Diamonds', time: '1 min ago', server: 'India' },
  { user: 'PhoenixPro', item: 'Weekly Pass', time: 'just now', server: 'Sri Lanka' },
  { user: 'DarkLegend99', item: '3688 Diamonds', time: '45s ago', server: 'India' },
  { user: 'BladeRunner', item: '344 Diamonds', time: '2 min ago', server: 'India' },
  { user: 'CrystalArrow', item: 'Starlight Pass', time: 'just now', server: 'Malaysia' },
]

export function LiveNotifications() {
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const showNext = () => {
      setExiting(false)
      setVisible(true)
      setTimeout(() => {
        setExiting(true)
        setTimeout(() => {
          setVisible(false)
          setCurrent((c) => (c + 1) % notifications.length)
        }, 400)
      }, 3500)
    }

    // Initial delay
    const initial = setTimeout(showNext, 2000)
    return () => clearTimeout(initial)
  }, [])

  useEffect(() => {
    if (!visible && !exiting) {
      const t = setTimeout(() => {
        setExiting(false)
        setVisible(true)
        const hide = setTimeout(() => {
          setExiting(true)
          setTimeout(() => {
            setVisible(false)
            setCurrent((c) => (c + 1) % notifications.length)
          }, 400)
        }, 3500)
        return () => clearTimeout(hide)
      }, 4000)
      return () => clearTimeout(t)
    }
  }, [visible, exiting])

  if (!visible) return null

  const notif = notifications[current]

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '90px',
        left: '20px',
        zIndex: 998,
        maxWidth: '280px',
        animation: exiting ? 'notification-out 0.4s ease forwards' : 'notification-in 0.4s ease forwards',
      }}
    >
      <div
        style={{
          background: 'rgba(10, 16, 35, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 200, 255, 0.25)',
          borderRadius: '12px',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 200, 255, 0.1)',
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #00c8ff22, #a855f722)',
            border: '1px solid rgba(0, 200, 255, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'var(--blue-neon)',
            fontFamily: 'Orbitron, monospace',
            flexShrink: 0,
          }}
        >
          {notif.user[0]}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 6px #22c55e',
                flexShrink: 0,
                animation: 'ping-dot 1.5s ease-in-out infinite',
              }}
            />
            <span style={{ fontSize: '0.7rem', color: '#22c55e', fontFamily: 'Orbitron, monospace', fontWeight: 600, letterSpacing: '0.05em' }}>
              LIVE
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <span style={{ color: 'var(--blue-neon)' }}>{notif.user}</span> bought
          </p>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 600 }}>
            {notif.item}
          </p>
          <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            {notif.server} · {notif.time}
          </p>
        </div>
      </div>
    </div>
  )
}
