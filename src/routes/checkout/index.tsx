import React, { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useCart } from '@/components/CartContext'
import { ShoppingCart, Trash2, Tag, CreditCard, Shield, ChevronRight, X } from 'lucide-react'

export const Route = createFileRoute('/checkout/')({
  component: CheckoutPage,
})

const UPI_OPTIONS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI', 'Amazon Pay']
const CARD_TYPES = ['Visa', 'Mastercard', 'Rupay']

function CheckoutPage() {
  const { state, dispatch, total, discountedTotal, itemCount, applyCoupon } = useCart()
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponSuccess, setCouponSuccess] = useState('')
  const [payMethod, setPayMethod] = useState<'upi' | 'card' | 'netbanking'>('upi')
  const [selectedUPI, setSelectedUPI] = useState('Google Pay')
  const [upiId, setUpiId] = useState('')
  const [processing, setProcessing] = useState(false)
  const [orderDone, setOrderDone] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })

  const handleCoupon = () => {
    if (!couponInput.trim()) return
    const ok = applyCoupon(couponInput.trim())
    if (ok) {
      setCouponSuccess(`✓ Coupon "${couponInput.toUpperCase()}" applied! ${state.discount || ''}% off`)
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code. Try BOOST20 or NEWUSER')
      setCouponSuccess('')
    }
  }

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.email || !formData.phone) return
    if (!state.uid) return
    setProcessing(true)
    setTimeout(() => {
      const id = 'CBS' + Date.now().toString().slice(-8)
      setOrderId(id)
      setOrderDone(true)
      setProcessing(false)
      dispatch({ type: 'CLEAR_CART' })
    }, 2200)
  }

  const finalTotal = state.discount > 0 ? discountedTotal : total
  const savings = total - finalTotal

  if (orderDone) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '440px' }}>
          {/* Success animation */}
          <div style={{
            width: 100, height: 100,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(0, 200, 255, 0.2))',
            border: '2px solid rgba(34, 197, 94, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: '0 0 40px rgba(34, 197, 94, 0.3)',
            animation: 'glow-pulse 2s ease-in-out infinite',
            fontSize: '2.5rem',
          }}>
            ✓
          </div>
          <h1 className="font-gaming" style={{ fontSize: '1.8rem', fontWeight: 900, color: '#22c55e', marginBottom: '12px' }}>
            Order Confirmed!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
            Your diamonds are being delivered to your MLBB account. This usually takes under 2 minutes.
          </p>
          <div style={{
            background: 'rgba(34, 197, 94, 0.08)',
            border: '1px solid rgba(34, 197, 94, 0.25)',
            borderRadius: '12px',
            padding: '16px 20px',
            marginBottom: '28px',
            textAlign: 'left',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Order ID</span>
              <span className="font-mono-tech" style={{ color: 'var(--blue-neon)', fontSize: '0.9rem', fontWeight: 600 }}>{orderId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Status</span>
              <span style={{ color: '#22c55e', fontSize: '0.82rem', fontWeight: 600 }}>Processing →</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Delivery ETA</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>~2 minutes</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/track-order">
              <button className="btn-neon-blue" style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '0.82rem' }}>
                Track Order
              </button>
            </Link>
            <Link to="/">
              <button style={{
                padding: '12px 20px', borderRadius: '10px', fontSize: '0.82rem',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--text-secondary)', cursor: 'pointer',
                fontFamily: 'Orbitron, monospace', fontWeight: 600,
              }}>
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (itemCount === 0) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center' }}>
        <div>
          <div style={{ fontSize: '4rem', marginBottom: '16px', opacity: 0.4 }}>🛒</div>
          <h2 className="font-gaming" style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '12px' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Add some diamond packages to get started.</p>
          <Link to="/topup">
            <button className="btn-neon-blue" style={{ padding: '13px 32px', borderRadius: '10px', fontSize: '0.85rem' }}>
              Browse Packages
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      <div style={{
        borderBottom: '1px solid rgba(0, 200, 255, 0.1)',
        padding: '40px 24px 32px',
        textAlign: 'center',
      }}>
        <h1 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '6px' }}>
          Checkout
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Complete your purchase securely</p>
      </div>

      <div style={{ maxWidth: '1000px', margin: '32px auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>
        {/* LEFT: Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Contact Info */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue-neon)', marginBottom: '18px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Contact Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Full Name *</label>
                <input className="input-gaming" type="text" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Email *</label>
                <input className="input-gaming" type="email" placeholder="your@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Phone *</label>
                <input className="input-gaming" type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
            </div>
          </div>

          {/* MLBB Account */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue-neon)', marginBottom: '18px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              MLBB Account
            </h3>
            {state.uid ? (
              <div style={{
                background: 'rgba(34, 197, 94, 0.08)',
                border: '1px solid rgba(34, 197, 94, 0.25)',
                borderRadius: '10px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.82rem', color: '#22c55e', fontWeight: 700 }}>UID Verified</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>UID: {state.uid} · Server: {state.server}</div>
                </div>
                <Link to="/topup" style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--blue-neon)', textDecoration: 'none' }}>Change</Link>
              </div>
            ) : (
              <div style={{
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: '10px',
                padding: '14px 16px',
                textAlign: 'center',
              }}>
                <p style={{ color: 'var(--gold)', fontSize: '0.85rem', marginBottom: '10px' }}>⚠ No MLBB account linked yet</p>
                <Link to="/topup">
                  <button className="btn-neon-blue" style={{ padding: '8px 20px', borderRadius: '8px', fontSize: '0.78rem' }}>
                    Enter UID on Top-Up Page
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--blue-neon)', marginBottom: '18px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Payment Method
            </h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {(['upi', 'card', 'netbanking'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setPayMethod(m)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: payMethod === m ? '1px solid rgba(0, 200, 255, 0.6)' : '1px solid rgba(255,255,255,0.1)',
                    background: payMethod === m ? 'rgba(0, 200, 255, 0.1)' : 'transparent',
                    color: payMethod === m ? 'var(--blue-neon)' : 'var(--text-secondary)',
                    fontFamily: 'Rajdhani, sans-serif',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {m === 'upi' ? 'UPI' : m === 'card' ? 'Card' : 'Net Banking'}
                </button>
              ))}
            </div>

            {payMethod === 'upi' && (
              <div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  {UPI_OPTIONS.map((u) => (
                    <button
                      key={u}
                      onClick={() => setSelectedUPI(u)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '6px',
                        border: selectedUPI === u ? '1px solid rgba(168, 85, 247, 0.5)' : '1px solid rgba(255,255,255,0.08)',
                        background: selectedUPI === u ? 'rgba(168, 85, 247, 0.1)' : 'rgba(255,255,255,0.03)',
                        color: selectedUPI === u ? 'var(--purple-neon)' : 'var(--text-muted)',
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      {u}
                    </button>
                  ))}
                </div>
                <input
                  className="input-gaming"
                  type="text"
                  placeholder="Enter UPI ID (e.g. name@upi)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                <div style={{ marginTop: '10px', padding: '10px 12px', background: 'rgba(0, 200, 255, 0.04)', border: '1px solid rgba(0, 200, 255, 0.12)', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  🔒 Powered by Razorpay — Your payment is 100% secure and encrypted
                </div>
              </div>
            )}

            {payMethod === 'card' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input className="input-gaming" type="text" placeholder="Card Number" maxLength={19} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input className="input-gaming" type="text" placeholder="MM / YY" maxLength={5} />
                  <input className="input-gaming" type="text" placeholder="CVV" maxLength={3} />
                </div>
                <input className="input-gaming" type="text" placeholder="Cardholder Name" />
                <div style={{ display: 'flex', gap: '8px' }}>
                  {CARD_TYPES.map((c) => (
                    <span key={c} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{c}</span>
                  ))}
                </div>
              </div>
            )}

            {payMethod === 'netbanking' && (
              <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                You'll be redirected to your bank's secure portal after placing the order.
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div style={{ position: 'sticky', top: '88px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-card" style={{ padding: '22px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '0.08em' }}>
              ORDER SUMMARY
            </h3>

            {state.items.map((item) => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="font-gaming" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--blue-neon)', whiteSpace: 'nowrap' }}>₹{item.price * item.quantity}</span>
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px', display: 'flex' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}

            {/* Coupon */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  className="input-gaming"
                  type="text"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  style={{ flex: 1 }}
                  onKeyDown={(e) => e.key === 'Enter' && handleCoupon()}
                />
                <button
                  onClick={handleCoupon}
                  style={{
                    padding: '0 14px',
                    borderRadius: '8px',
                    background: 'rgba(0, 200, 255, 0.1)',
                    border: '1px solid rgba(0, 200, 255, 0.3)',
                    color: 'var(--blue-neon)',
                    cursor: 'pointer',
                    fontFamily: 'Orbitron, monospace',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Tag size={14} />
                </button>
              </div>
              {couponError && <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: '4px' }}>{couponError}</p>}
              {couponSuccess && <p style={{ color: '#22c55e', fontSize: '0.75rem', marginTop: '4px' }}>{couponSuccess}</p>}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', marginTop: '6px' }}>Try: BOOST20, NEWUSER, MLBB10</p>
            </div>

            {/* Totals */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              {state.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#22c55e' }}>
                  <span>Discount ({state.discount}%)</span>
                  <span>-₹{Math.round(savings)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span>Processing Fee</span>
                <span style={{ color: '#22c55e' }}>FREE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="font-gaming" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Total</span>
                <span className="font-gaming" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--blue-neon)' }}>₹{Math.round(finalTotal)}</span>
              </div>
            </div>
          </div>

          {/* Place Order */}
          <button
            className="btn-neon-blue"
            onClick={handlePlaceOrder}
            disabled={processing || !formData.name || !formData.email || !state.uid}
            style={{
              padding: '15px',
              borderRadius: '12px',
              fontSize: '0.9rem',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              opacity: processing ? 0.7 : (!formData.name || !formData.email || !state.uid) ? 0.5 : 1,
              cursor: processing || (!formData.name || !formData.email || !state.uid) ? 'not-allowed' : 'pointer',
            }}
          >
            <CreditCard size={18} />
            {processing ? 'Processing Payment...' : `Pay ₹${Math.round(finalTotal)}`}
          </button>

          {!state.uid && (
            <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#f87171' }}>
              ⚠ Please verify your MLBB UID on the <Link to="/topup" style={{ color: 'var(--blue-neon)', textDecoration: 'none' }}>Top-Up page</Link> first
            </p>
          )}

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Shield size={12} />
            SSL Encrypted · Safe & Secure Payment
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 360px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
