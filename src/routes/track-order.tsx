import React, { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Search, Package, CheckCircle, Clock, AlertCircle, ChevronRight } from 'lucide-react'

export const Route = createFileRoute('/track-order')({
  component: TrackOrderPage,
})

type OrderStatus = 'processing' | 'delivering' | 'completed' | 'failed' | null

const DEMO_ORDERS: Record<string, { status: OrderStatus; item: string; uid: string; server: string; date: string; amount: number }> = {
  'CBS12345678': { status: 'completed', item: '1025 Diamonds', uid: '1234567890', server: 'India', date: '2024-12-28 14:23', amount: 1300 },
  'CBS87654321': { status: 'delivering', item: 'Starlight Pass', uid: '9876543210', server: 'Bangladesh', date: '2024-12-28 16:45', amount: 280 },
  'CBS11111111': { status: 'processing', item: '514 Diamonds', uid: '1111111111', server: 'India', date: '2024-12-28 17:01', amount: 650 },
}

function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [result, setResult] = useState<typeof DEMO_ORDERS[string] | null | 'not-found'>(null)
  const [searching, setSearching] = useState(false)

  const handleSearch = () => {
    if (!orderId.trim()) return
    setSearching(true)
    setTimeout(() => {
      const found = DEMO_ORDERS[orderId.trim().toUpperCase()]
      setResult(found || 'not-found')
      setSearching(false)
    }, 1200)
  }

  const steps = [
    { key: 'processing', label: 'Order Placed', desc: 'Payment confirmed', icon: '📋' },
    { key: 'delivering', label: 'Processing', desc: 'Top-up in progress', icon: '⚡' },
    { key: 'completed', label: 'Delivered', desc: 'Diamonds credited!', icon: '✓' },
  ]

  const getStepIndex = (status: OrderStatus) => {
    if (status === 'processing') return 0
    if (status === 'delivering') return 1
    if (status === 'completed') return 2
    return -1
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(0, 100, 150, 0.12) 0%, transparent 100%)',
        borderBottom: '1px solid rgba(0, 200, 255, 0.08)',
        padding: '48px 24px 40px',
        textAlign: 'center',
      }}>
        <div className="font-gaming" style={{ fontSize: '0.65rem', color: 'var(--blue-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
          📦 Order Tracker
        </div>
        <h1 className="font-gaming" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Track Your <span className="text-gradient-blue">Order</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem' }}>
          Enter your Order ID to check the real-time status of your diamond delivery.
        </p>
      </div>

      <div style={{ maxWidth: '680px', margin: '48px auto', padding: '0 24px' }}>
        {/* Search */}
        <div className="glass-card" style={{ padding: '28px', marginBottom: '28px' }}>
          <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '0.08em' }}>
            ENTER ORDER ID
          </h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              className="input-gaming"
              type="text"
              placeholder="e.g. CBS12345678"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              style={{ flex: 1, textTransform: 'uppercase' }}
            />
            <button
              className="btn-neon-blue"
              onClick={handleSearch}
              disabled={searching}
              style={{
                padding: '12px 20px',
                borderRadius: '8px',
                fontSize: '0.82rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                whiteSpace: 'nowrap',
                opacity: searching ? 0.7 : 1,
              }}
            >
              <Search size={16} />
              {searching ? '...' : 'Track'}
            </button>
          </div>
          <p style={{ marginTop: '10px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Your Order ID was sent to your email after purchase. Try: CBS12345678
          </p>
        </div>

        {/* Results */}
        {result === 'not-found' && (
          <div className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
            <AlertCircle size={40} color="#f87171" style={{ marginBottom: '12px' }} />
            <h3 className="font-gaming" style={{ color: '#f87171', fontSize: '1rem', marginBottom: '8px' }}>Order Not Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              We couldn't find an order with that ID. Please double-check your Order ID from your confirmation email.
            </p>
            <p style={{ marginTop: '14px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Still having issues? <Link to="/contact" style={{ color: 'var(--blue-neon)', textDecoration: 'none' }}>Contact Support →</Link>
            </p>
          </div>
        )}

        {result && result !== 'not-found' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Order info */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Order ID</div>
                  <div className="font-mono-tech" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--blue-neon)' }}>{orderId.toUpperCase()}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Date & Time</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>{result.date}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Amount Paid</div>
                  <div className="font-gaming" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--gold)' }}>₹{result.amount}</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Package</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Package size={14} color="var(--blue-neon)" />
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{result.item}</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>MLBB Account</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>
                    UID: {result.uid} · {result.server}
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '20px',
                background: result.status === 'completed'
                  ? 'rgba(34, 197, 94, 0.12)'
                  : result.status === 'failed'
                  ? 'rgba(248, 113, 113, 0.12)'
                  : 'rgba(0, 200, 255, 0.12)',
                border: `1px solid ${result.status === 'completed' ? 'rgba(34, 197, 94, 0.35)' : result.status === 'failed' ? 'rgba(248, 113, 113, 0.35)' : 'rgba(0, 200, 255, 0.35)'}`,
                marginBottom: '20px',
              }}>
                <div style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: result.status === 'completed' ? '#22c55e' : result.status === 'failed' ? '#f87171' : 'var(--blue-neon)',
                  boxShadow: `0 0 8px ${result.status === 'completed' ? '#22c55e' : result.status === 'failed' ? '#f87171' : 'var(--blue-neon)'}`,
                  animation: result.status !== 'completed' ? 'ping-dot 1.5s infinite' : 'none',
                }} />
                <span className="font-gaming" style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: result.status === 'completed' ? '#22c55e' : result.status === 'failed' ? '#f87171' : 'var(--blue-neon)',
                  letterSpacing: '0.08em',
                }}>
                  {result.status === 'completed' ? 'DELIVERED' : result.status === 'delivering' ? 'IN PROGRESS' : 'PROCESSING'}
                </span>
              </div>

              {/* Progress steps */}
              <div style={{ position: 'relative' }}>
                {/* Progress bar */}
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  left: '20px',
                  right: '20px',
                  height: '2px',
                  background: 'rgba(255,255,255,0.06)',
                }}>
                  <div style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #00c8ff, #a855f7)',
                    width: result.status === 'completed' ? '100%' : result.status === 'delivering' ? '50%' : '0%',
                    transition: 'width 1s ease',
                    boxShadow: '0 0 10px rgba(0, 200, 255, 0.5)',
                  }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', position: 'relative', zIndex: 1 }}>
                  {steps.map((step, i) => {
                    const activeIdx = getStepIndex(result.status)
                    const isDone = i <= activeIdx
                    const isCurrent = i === activeIdx
                    return (
                      <div key={step.key} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <div style={{
                          width: 40, height: 40,
                          borderRadius: '50%',
                          background: isDone
                            ? 'linear-gradient(135deg, #00c8ff, #a855f7)'
                            : 'rgba(255,255,255,0.05)',
                          border: isCurrent
                            ? '2px solid rgba(0, 200, 255, 0.7)'
                            : isDone
                            ? '2px solid rgba(0, 200, 255, 0.5)'
                            : '2px solid rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                          boxShadow: isDone ? '0 0 20px rgba(0, 200, 255, 0.3)' : 'none',
                          animation: isCurrent ? 'glow-pulse-blue 2s ease-in-out infinite' : 'none',
                        }}>
                          {step.icon}
                        </div>
                        <div>
                          <div style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.65rem', fontWeight: 700, color: isDone ? 'var(--blue-neon)' : 'var(--text-muted)' }}>
                            {step.label}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{step.desc}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {result.status === 'completed' && (
                <div style={{
                  marginTop: '20px',
                  padding: '14px 16px',
                  background: 'rgba(34, 197, 94, 0.08)',
                  border: '1px solid rgba(34, 197, 94, 0.25)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <CheckCircle size={18} color="#22c55e" />
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#22c55e', fontWeight: 600 }}>
                    {result.item} successfully delivered to your account!
                  </p>
                </div>
              )}

              {result.status === 'delivering' && (
                <div style={{
                  marginTop: '20px',
                  padding: '14px 16px',
                  background: 'rgba(0, 200, 255, 0.06)',
                  border: '1px solid rgba(0, 200, 255, 0.2)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <Clock size={18} color="var(--blue-neon)" style={{ animation: 'spin-slow 4s linear infinite' }} />
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--blue-neon)', fontWeight: 600 }}>
                    Top-up in progress — usually completes within 2 minutes
                  </p>
                </div>
              )}
            </div>

            {/* Help */}
            <div style={{
              background: 'rgba(10, 16, 35, 0.6)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '12px',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Need help with this order?
              </p>
              <Link to="/contact" style={{ textDecoration: 'none' }}>
                <button style={{
                  padding: '9px 18px',
                  borderRadius: '8px',
                  background: 'rgba(0, 200, 255, 0.08)',
                  border: '1px solid rgba(0, 200, 255, 0.25)',
                  color: 'var(--blue-neon)',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  Contact Support <ChevronRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* Quick links */}
        {!result && (
          <div style={{ marginTop: '12px' }}>
            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Don't have an order ID? Didn't receive a confirmation email?
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <button style={{
                  padding: '10px 20px', borderRadius: '8px',
                  background: 'rgba(0, 200, 255, 0.06)', border: '1px solid rgba(0, 200, 255, 0.2)',
                  color: 'var(--blue-neon)', cursor: 'pointer',
                  fontFamily: 'Orbitron, monospace', fontSize: '0.78rem', fontWeight: 600,
                }}>
                  Contact Support
                </button>
              </Link>
              <Link to="/topup">
                <button style={{
                  padding: '10px 20px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--text-secondary)', cursor: 'pointer',
                  fontFamily: 'Orbitron, monospace', fontSize: '0.78rem', fontWeight: 600,
                }}>
                  New Top-Up
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
