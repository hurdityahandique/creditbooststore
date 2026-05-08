import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ textAlign: 'center', maxWidth: '420px' }}>
        <div style={{
          width: 90, height: 90,
          borderRadius: '50%',
          background: 'rgba(248, 113, 113, 0.15)',
          border: '2px solid rgba(248, 113, 113, 0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 24px',
          fontSize: '2.5rem',
          boxShadow: '0 0 30px rgba(248, 113, 113, 0.2)',
        }}>
          ✕
        </div>
        <h1 className="font-gaming" style={{ fontSize: '1.8rem', fontWeight: 900, color: '#f87171', marginBottom: '12px' }}>
          Payment Cancelled
        </h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
          Your payment was cancelled. No charges were made. You can try again whenever you're ready.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/checkout">
            <button className="btn-neon-blue" style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '0.82rem' }}>Try Again</button>
          </Link>
          <Link to="/">
            <button style={{ padding: '12px 20px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'Orbitron, monospace', fontWeight: 600, fontSize: '0.82rem' }}>
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
