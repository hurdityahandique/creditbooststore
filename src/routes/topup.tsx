import React, { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { diamondPackages } from '@/data/mlbb-products'
import { useCart } from '@/components/CartContext'
import { ShoppingCart, Info, Search, AlertCircle } from 'lucide-react'

export const Route = createFileRoute('/topup')({
  component: TopUpPage,
})

const SERVERS = ['India', 'Bangladesh', 'Nepal', 'Sri Lanka', 'Malaysia', 'Philippines', 'Singapore', 'Indonesia']

function DiamondIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 9l10 13L22 9z" fill="url(#dg2)" stroke="rgba(0,200,255,0.5)" strokeWidth="0.5"/>
      <path d="M2 9h20M12 2l5 7M12 2l-5 7" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="dg2" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00c8ff"/>
          <stop offset="100%" stopColor="#a855f7"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

function TopUpPage() {
  const { addDiamond, state, dispatch } = useCart()
  const [uid, setUid] = useState('')
  const [server, setServer] = useState('India')
  const [verified, setVerified] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [verifyError, setVerifyError] = useState('')
  const [addedId, setAddedId] = useState<string | null>(null)
  const [selectedPkg, setSelectedPkg] = useState<string | null>(null)

  const fakePlayerName = 'RaiderX_' + uid.slice(-3)

  const handleVerify = () => {
    if (!uid || uid.length < 6) {
      setVerifyError('Please enter a valid UID (minimum 6 characters)')
      return
    }
    setVerifyError('')
    setVerifying(true)
    setTimeout(() => {
      setVerifying(false)
      setVerified(true)
      dispatch({ type: 'SET_UID', uid })
      dispatch({ type: 'SET_SERVER', server })
    }, 1500)
  }

  const handleAdd = (pkg: typeof diamondPackages[0]) => {
    addDiamond(pkg)
    setAddedId(pkg.id)
    setSelectedPkg(pkg.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Page Header */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(0, 50, 100, 0.2) 0%, transparent 100%)',
        borderBottom: '1px solid rgba(0, 200, 255, 0.1)',
        padding: '48px 24px 40px',
        textAlign: 'center',
      }}>
        <div className="font-gaming" style={{ fontSize: '0.65rem', color: 'var(--blue-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
          💎 Instant Credit
        </div>
        <h1 className="font-gaming" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Diamond <span className="text-gradient-blue">Top-Up</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem' }}>
          Enter your MLBB UID and server, choose your package, and receive diamonds instantly.
        </p>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr min(380px, 100%)', gap: '28px', alignItems: 'start' }}>
          {/* LEFT: Packages */}
          <div>
            <h2 className="font-gaming" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px', letterSpacing: '0.05em' }}>
              SELECT PACKAGE
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px' }}>
              {diamondPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkg(pkg.id)}
                  className={`diamond-card ${pkg.popular ? 'popular' : ''}`}
                  style={{
                    padding: '18px',
                    background: selectedPkg === pkg.id
                      ? pkg.popular ? 'rgba(168, 85, 247, 0.12)' : 'rgba(0, 200, 255, 0.08)'
                      : 'rgba(10, 16, 35, 0.85)',
                    border: selectedPkg === pkg.id
                      ? `2px solid ${pkg.popular ? 'rgba(168, 85, 247, 0.7)' : 'rgba(0, 200, 255, 0.6)'}`
                      : '1px solid rgba(0, 200, 255, 0.15)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    backdropFilter: 'blur(20px)',
                    transition: 'all 0.2s',
                  }}
                >
                  {pkg.badge && (
                    <div style={{
                      position: 'absolute', top: 0, left: 0, right: 0,
                      background: pkg.popular ? 'linear-gradient(90deg, #7c3aed, #a855f7)' : pkg.bestValue ? 'linear-gradient(90deg, #b45309, #f59e0b)' : 'linear-gradient(90deg, #0088bb, #00c8ff)',
                      padding: '3px',
                      textAlign: 'center',
                      fontFamily: 'Orbitron, monospace',
                      fontSize: '0.55rem',
                      fontWeight: 700,
                      color: 'white',
                      letterSpacing: '0.1em',
                    }}>
                      {pkg.badge}
                    </div>
                  )}
                  <div style={{ paddingTop: pkg.badge ? '16px' : 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                      <DiamondIcon size={20} />
                      <span className="font-gaming" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {pkg.diamonds}
                      </span>
                    </div>
                    {pkg.bonus > 0 && (
                      <div style={{ fontSize: '0.7rem', color: '#22c55e', fontWeight: 600, marginBottom: '8px' }}>
                        +{pkg.bonus} bonus
                      </div>
                    )}
                    <div className="font-gaming" style={{
                      fontSize: '1.1rem', fontWeight: 800,
                      color: pkg.popular ? 'var(--purple-neon)' : pkg.bestValue ? 'var(--gold)' : 'var(--blue-neon)',
                    }}>
                      ₹{pkg.price}
                    </div>
                    {pkg.originalPrice && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>₹{pkg.originalPrice}</div>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); handleAdd(pkg) }}
                      className={pkg.popular ? 'btn-neon-purple' : pkg.bestValue ? 'btn-neon-gold' : 'btn-neon-blue'}
                      style={{ width: '100%', padding: '7px', borderRadius: '6px', fontSize: '0.7rem', marginTop: '10px' }}
                    >
                      {addedId === pkg.id ? '✓ Added!' : 'Add'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: UID form + cart summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '88px' }}>
            {/* UID Input */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue-neon)', marginBottom: '20px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Your MLBB Account
              </h3>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Player UID *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    className="input-gaming"
                    type="text"
                    value={uid}
                    onChange={(e) => { setUid(e.target.value); setVerified(false) }}
                    placeholder="Enter your MLBB UID"
                    maxLength={20}
                  />
                  {uid.length > 0 && (
                    <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}>
                      <Search size={16} color="var(--text-muted)" />
                    </div>
                  )}
                </div>
                {verifyError && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '6px', color: '#f87171', fontSize: '0.78rem' }}>
                    <AlertCircle size={12} />
                    {verifyError}
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Server *
                </label>
                <select
                  className="input-gaming"
                  value={server}
                  onChange={(e) => { setServer(e.target.value); setVerified(false) }}
                  style={{ appearance: 'none', cursor: 'pointer' }}
                >
                  {SERVERS.map((s) => (
                    <option key={s} value={s} style={{ background: 'var(--bg-secondary)' }}>{s}</option>
                  ))}
                </select>
              </div>

              {verified ? (
                <div style={{
                  background: 'rgba(34, 197, 94, 0.08)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.82rem', color: '#22c55e', fontWeight: 700 }}>Account Verified</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{fakePlayerName} · {server}</div>
                  </div>
                </div>
              ) : (
                <button
                  className="btn-neon-blue"
                  onClick={handleVerify}
                  disabled={verifying}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', fontSize: '0.82rem', opacity: verifying ? 0.7 : 1 }}
                >
                  {verifying ? 'Verifying...' : 'Verify Account'}
                </button>
              )}

              <div style={{
                marginTop: '14px',
                padding: '10px 12px',
                background: 'rgba(0, 200, 255, 0.05)',
                border: '1px solid rgba(0, 200, 255, 0.15)',
                borderRadius: '8px',
                display: 'flex',
                gap: '8px',
                alignItems: 'flex-start',
              }}>
                <Info size={14} color="var(--blue-neon)" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  Find your UID in MLBB: Profile → tap your Avatar → copy the ID number below your name.
                </p>
              </div>
            </div>

            {/* Cart summary */}
            <div className="glass-card" style={{ padding: '20px' }}>
              <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '14px', letterSpacing: '0.08em' }}>
                Cart Summary
              </h3>
              {state.items.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '20px 0' }}>
                  No items yet. Select a package above.
                </p>
              ) : (
                <>
                  {state.items.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{item.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                      </div>
                      <div className="font-gaming" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--blue-neon)' }}>
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                  <Link to="/checkout">
                    <button className="btn-neon-blue" style={{ width: '100%', padding: '12px', borderRadius: '8px', fontSize: '0.82rem', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <ShoppingCart size={16} />
                      Proceed to Checkout
                    </button>
                  </Link>
                </>
              )}
            </div>

            {/* How it works */}
            <div className="glass-card" style={{ padding: '20px' }}>
              <h3 className="font-gaming" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '14px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                How It Works
              </h3>
              {[
                { step: '01', text: 'Enter your MLBB UID & Server' },
                { step: '02', text: 'Select your diamond package' },
                { step: '03', text: 'Complete payment securely' },
                { step: '04', text: 'Diamonds delivered instantly!' },
              ].map((item) => (
                <div key={item.step} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                  <div style={{
                    width: 28, height: 28,
                    borderRadius: '6px',
                    background: 'rgba(0, 200, 255, 0.1)',
                    border: '1px solid rgba(0, 200, 255, 0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Orbitron, monospace',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    color: 'var(--blue-neon)',
                    flexShrink: 0,
                  }}>
                    {item.step}
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr min(380px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
