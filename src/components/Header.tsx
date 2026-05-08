import React, { useState, useEffect } from 'react'
import { Link, useRouter } from '@tanstack/react-router'
import { ShoppingCart, Menu, X, Zap, ChevronDown } from 'lucide-react'
import { useCart } from './CartContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Top-Up', to: '/topup' },
  { label: 'Weekly Pass', to: '/weekly-pass' },
  { label: 'Track Order', to: '/track-order' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const { itemCount } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cartPulse, setCartPulse] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handle)
    return () => window.removeEventListener('scroll', handle)
  }, [])

  useEffect(() => {
    if (itemCount > 0) {
      setCartPulse(true)
      const t = setTimeout(() => setCartPulse(false), 600)
      return () => clearTimeout(t)
    }
  }, [itemCount])

  const currentPath = router.state.location.pathname

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(5, 8, 16, 0.95)'
          : 'rgba(5, 8, 16, 0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(0, 200, 255, 0.2)'
          : '1px solid rgba(0, 200, 255, 0.08)',
        boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.5)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 38, height: 38,
              background: 'linear-gradient(135deg, #00c8ff, #a855f7)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(0, 200, 255, 0.4)',
            }}>
              <Zap size={20} color="white" />
            </div>
            <div>
              <div className="font-gaming" style={{
                fontSize: '1rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, #00c8ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.1,
              }}>
                Credit Boost
              </div>
              <div className="font-gaming" style={{
                fontSize: '0.6rem',
                color: 'var(--text-muted)',
                letterSpacing: '0.2em',
                fontWeight: 500,
              }}>
                STORE
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden-mobile">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  letterSpacing: '0.02em',
                  color: currentPath === link.to ? 'var(--blue-neon)' : 'var(--text-secondary)',
                  background: currentPath === link.to ? 'rgba(0, 200, 255, 0.08)' : 'transparent',
                  border: currentPath === link.to ? '1px solid rgba(0, 200, 255, 0.2)' : '1px solid transparent',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  if (currentPath !== link.to) {
                    (e.target as HTMLElement).style.color = 'var(--text-primary)'
                    ;(e.target as HTMLElement).style.background = 'rgba(255,255,255,0.04)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentPath !== link.to) {
                    (e.target as HTMLElement).style.color = 'var(--text-secondary)'
                    ;(e.target as HTMLElement).style.background = 'transparent'
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Cart */}
            <Link to="/checkout" style={{ position: 'relative', textDecoration: 'none' }}>
              <div
                style={{
                  width: 42, height: 42,
                  borderRadius: '10px',
                  border: '1px solid rgba(0, 200, 255, 0.25)',
                  background: 'rgba(0, 200, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  transform: cartPulse ? 'scale(1.15)' : 'scale(1)',
                }}
              >
                <ShoppingCart size={18} color="var(--blue-neon)" />
                {itemCount > 0 && (
                  <div style={{
                    position: 'absolute',
                    top: -6, right: -6,
                    width: 20, height: 20,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    color: 'white',
                    fontFamily: 'Orbitron, monospace',
                    boxShadow: '0 0 10px rgba(168, 85, 247, 0.6)',
                  }}>
                    {itemCount > 9 ? '9+' : itemCount}
                  </div>
                )}
              </div>
            </Link>

            {/* Login button - desktop only */}
            <div className="hidden-mobile">
              <button
                className="btn-neon-blue"
                style={{
                  padding: '8px 18px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                Login
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: 'none',
                width: 42, height: 42,
                borderRadius: '10px',
                border: '1px solid rgba(0, 200, 255, 0.2)',
                background: 'rgba(0, 200, 255, 0.05)',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--blue-neon)',
              }}
              className="show-mobile"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'rgba(5, 8, 16, 0.98)',
          borderTop: '1px solid rgba(0, 200, 255, 0.15)',
          padding: '16px 20px 20px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: currentPath === link.to ? 'var(--blue-neon)' : 'var(--text-secondary)',
                  background: currentPath === link.to ? 'rgba(0, 200, 255, 0.08)' : 'transparent',
                  border: '1px solid transparent',
                  borderColor: currentPath === link.to ? 'rgba(0, 200, 255, 0.2)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
            <button className="btn-neon-blue" style={{ marginTop: '12px', padding: '12px', borderRadius: '10px', fontSize: '0.9rem' }}>
              Login / Sign Up
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}
