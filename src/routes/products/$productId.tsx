import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center' }}>
      <div>
        <h2 className="font-gaming" style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Page Moved</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>This page has been replaced by our new top-up system.</p>
        <Link to="/topup">
          <button className="btn-neon-blue" style={{ padding: '12px 24px', borderRadius: '10px', fontSize: '0.85rem' }}>
            Go to Top-Up →
          </button>
        </Link>
      </div>
    </div>
  )
}
