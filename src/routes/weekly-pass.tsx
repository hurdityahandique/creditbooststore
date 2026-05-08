import React, { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { weeklyPasses } from '@/data/mlbb-products'
import { useCart } from '@/components/CartContext'
import { Check, Star, ShoppingCart } from 'lucide-react'

export const Route = createFileRoute('/weekly-pass')({
  component: WeeklyPassPage,
})

function WeeklyPassPage() {
  const { addWeeklyPass, state } = useCart()
  const [addedId, setAddedId] = useState<string | null>(null)

  const handleAdd = (pass: typeof weeklyPasses[0]) => {
    addWeeklyPass(pass)
    setAddedId(pass.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(100, 20, 200, 0.15) 0%, transparent 100%)',
        borderBottom: '1px solid rgba(168, 85, 247, 0.1)',
        padding: '48px 24px 40px',
        textAlign: 'center',
      }}>
        <div className="font-gaming" style={{ fontSize: '0.65rem', color: 'var(--purple-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
          ⭐ Premium Passes
        </div>
        <h1 className="font-gaming" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Weekly & <span className="text-gradient-purple">Monthly Passes</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem' }}>
          Get more for your money with our premium pass bundles. Exclusive skins, daily diamonds, and bonus rewards.
        </p>
      </div>

      <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 24px' }}>
        {/* Pass cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
          {weeklyPasses.map((pass) => (
            <div
              key={pass.id}
              className="glass-card"
              style={{
                padding: '28px',
                position: 'relative',
                overflow: 'hidden',
                border: pass.popular ? `1px solid ${pass.color}55` : undefined,
                boxShadow: pass.popular ? `0 0 40px ${pass.color}18` : undefined,
                transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'
                ;(e.currentTarget as HTMLElement).style.borderColor = `${pass.color}55`
                ;(e.currentTarget as HTMLElement).style.boxShadow = `0 24px 60px ${pass.color}20`
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                if (!pass.popular) {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 200, 255, 0.25)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                } else {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${pass.color}18`
                }
              }}
            >
              {/* BG glow */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
                background: `linear-gradient(180deg, ${pass.color}0a 0%, transparent 100%)`,
                pointerEvents: 'none',
              }} />

              {pass.popular && (
                <div style={{
                  position: 'absolute',
                  top: '16px', right: '16px',
                  background: `linear-gradient(135deg, ${pass.color}cc, ${pass.color})`,
                  padding: '3px 12px',
                  borderRadius: '20px',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '0.1em',
                }}>
                  POPULAR
                </div>
              )}

              {/* Icon area */}
              <div style={{
                width: 56, height: 56,
                borderRadius: '14px',
                background: `${pass.color}18`,
                border: `1px solid ${pass.color}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                boxShadow: `0 0 20px ${pass.color}20`,
              }}>
                <Star size={28} fill={pass.color} color={pass.color} />
              </div>

              <h3 className="font-gaming" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {pass.name}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>{pass.subtitle}</p>

              {/* Diamond count */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: `${pass.color}10`,
                border: `1px solid ${pass.color}25`,
                borderRadius: '10px',
                padding: '10px 14px',
                marginBottom: '16px',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 9l10 13L22 9z" fill={pass.color} opacity="0.8"/>
                  <path d="M2 9h20M12 2l5 7M12 2l-5 7" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
                </svg>
                <div>
                  <div className="font-gaming" style={{ fontSize: '1.1rem', fontWeight: 800, color: pass.color }}>
                    {pass.diamonds + pass.bonusDiamonds} Diamonds
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {pass.diamonds} base + {pass.bonusDiamonds} bonus · {pass.duration}
                  </div>
                </div>
              </div>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {pass.features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <div style={{
                      width: 18, height: 18,
                      borderRadius: '50%',
                      background: `${pass.color}20`,
                      border: `1px solid ${pass.color}40`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Check size={10} color={pass.color} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div style={{ marginBottom: '16px' }}>
                <div className="font-gaming" style={{ fontSize: '1.8rem', fontWeight: 900, color: pass.color }}>
                  ₹{pass.price}
                </div>
                {pass.originalPrice && (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span style={{ textDecoration: 'line-through' }}>₹{pass.originalPrice}</span>
                    {' '}
                    <span style={{ color: '#22c55e', fontWeight: 600 }}>
                      {Math.round((1 - pass.price / pass.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleAdd(pass)}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${pass.color}cc, ${pass.color})`,
                  border: `1px solid ${pass.color}`,
                  boxShadow: `0 0 20px ${pass.color}30`,
                  color: 'white',
                  fontFamily: 'Orbitron, monospace',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.05em',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <ShoppingCart size={16} />
                {addedId === pass.id ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="glass-card" style={{ padding: '32px', marginBottom: '40px' }}>
          <h2 className="font-gaming" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '24px', letterSpacing: '0.05em' }}>
            PASS COMPARISON
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '10px 16px', color: 'var(--text-muted)', fontFamily: 'Orbitron, monospace', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    FEATURE
                  </th>
                  {weeklyPasses.map((p) => (
                    <th key={p.id} style={{ textAlign: 'center', padding: '10px 16px', color: p.color, fontFamily: 'Orbitron, monospace', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Total Diamonds', vals: ['120', '360', '650'] },
                  { label: 'Duration', vals: ['7 Days', '30 Days', '30 Days'] },
                  { label: 'Exclusive Skin', vals: ['—', '✓', '✓'] },
                  { label: 'Animated Profile', vals: ['—', '—', '✓'] },
                  { label: 'Battle Emote', vals: ['—', '—', '✓'] },
                  { label: 'Priority Support', vals: ['—', '—', '✓'] },
                ].map((row, i) => (
                  <tr key={row.label} style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.015)' : 'transparent' }}>
                    <td style={{ padding: '10px 16px', color: 'var(--text-secondary)', fontWeight: 500 }}>{row.label}</td>
                    {row.vals.map((v, j) => (
                      <td key={j} style={{ textAlign: 'center', padding: '10px 16px', color: v === '—' ? 'var(--text-muted)' : v === '✓' ? '#22c55e' : weeklyPasses[j].color, fontWeight: v === '✓' ? 700 : 400 }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cart CTA */}
        {state.items.length > 0 && (
          <div style={{
            position: 'fixed',
            bottom: '24px',
            right: '90px',
            zIndex: 997,
          }}>
            <Link to="/checkout">
              <button className="btn-neon-blue" style={{
                padding: '13px 24px',
                borderRadius: '12px',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 200, 255, 0.3)',
              }}>
                <ShoppingCart size={18} />
                Checkout · {state.items.length} item{state.items.length > 1 ? 's' : ''}
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
