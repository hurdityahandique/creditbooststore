import React, { useState, useEffect } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { diamondPackages, reviews, faqs, weeklyPasses } from '@/data/mlbb-products'
import { useCart } from '@/components/CartContext'
import { ChevronDown, ChevronUp, Star, Shield, Zap, Clock, Headphones, TrendingUp, Check } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function DiamondIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L2 9l10 13L22 9z" fill="url(#dg)" stroke="rgba(0,200,255,0.5)" strokeWidth="0.5"/>
      <path d="M2 9h20M12 2l5 7M12 2l-5 7" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="dg" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00c8ff"/>
          <stop offset="100%" stopColor="#a855f7"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

function HomePage() {
  const { addDiamond, addWeeklyPass } = useCart()
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [addedId, setAddedId] = useState<string | null>(null)

  const handleAdd = (pkg: typeof diamondPackages[0]) => {
    addDiamond(pkg)
    setAddedId(pkg.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  return (
    <div>
      {/* HERO */}
      <section
        className="hero-bg grid-bg"
        style={{ position: 'relative', overflow: 'hidden', minHeight: '88vh', display: 'flex', alignItems: 'center' }}
      >
        {/* Floating orbs */}
        <div style={{
          position: 'absolute', top: '15%', left: '5%',
          width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 200, 255, 0.12) 0%, transparent 70%)',
          animation: 'float-slow 10s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '25%', right: '8%',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite reverse',
          pointerEvents: 'none',
        }} />

        {/* Animated rotating ring */}
        <div style={{
          position: 'absolute', right: '5%', top: '50%',
          transform: 'translateY(-50%)',
          width: 380, height: 380,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }} className="hidden-mobile">
          <div style={{
            position: 'absolute',
            width: '100%', height: '100%',
            borderRadius: '50%',
            border: '1px solid rgba(0, 200, 255, 0.15)',
            animation: 'spin-slow 25s linear infinite',
          }} />
          <div style={{
            position: 'absolute',
            width: '80%', height: '80%',
            borderRadius: '50%',
            border: '1px dashed rgba(168, 85, 247, 0.2)',
            animation: 'counter-spin 18s linear infinite',
          }} />
          <div style={{
            position: 'absolute',
            width: '60%', height: '60%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 100, 200, 0.15) 0%, transparent 70%)',
            border: '1px solid rgba(0, 200, 255, 0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ animation: 'float 6s ease-in-out infinite' }}>
              <DiamondIcon size={80} />
            </div>
          </div>
          {/* Orbiting dots */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div key={deg} style={{
              position: 'absolute',
              width: '100%', height: '100%',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              transform: `rotate(${deg}deg)`,
              animation: 'spin-slow 25s linear infinite',
            }}>
              <div style={{
                width: 8, height: 8,
                borderRadius: '50%',
                background: deg % 120 === 0 ? 'var(--blue-neon)' : 'var(--purple-neon)',
                boxShadow: deg % 120 === 0 ? '0 0 10px var(--blue-neon)' : '0 0 10px var(--purple-neon)',
                marginTop: 8,
              }} />
            </div>
          ))}
        </div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '80px 24px 60px', width: '100%' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(0, 200, 255, 0.08)',
            border: '1px solid rgba(0, 200, 255, 0.25)',
            borderRadius: '20px',
            padding: '5px 14px',
            marginBottom: '24px',
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', animation: 'ping-dot 1.5s infinite' }} />
            <span className="font-gaming" style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--blue-neon)', letterSpacing: '0.1em' }}>
              INSTANT DELIVERY · 50K+ ORDERS SERVED
            </span>
          </div>

          <h1
            className="hero-title font-gaming"
            style={{
              fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '20px',
              maxWidth: '700px',
            }}
          >
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>Power Up Your</span>
            <span style={{
              display: 'block',
              background: 'linear-gradient(135deg, #00c8ff 0%, #a855f7 60%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradient-shift 4s ease infinite',
              backgroundSize: '200% 200%',
            }}>
              MLBB Legend
            </span>
          </h1>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            fontWeight: 500,
            lineHeight: 1.7,
            maxWidth: '520px',
            marginBottom: '36px',
          }}>
            India's most trusted Mobile Legends: Bang Bang diamond top-up store. Instant delivery, lowest prices, 24/7 support.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/topup">
              <button
                className="btn-neon-blue"
                style={{ padding: '14px 32px', borderRadius: '10px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Zap size={18} />
                Top-Up Now
              </button>
            </Link>
            <Link to="/weekly-pass">
              <button
                className="btn-neon-purple"
                style={{ padding: '14px 28px', borderRadius: '10px', fontSize: '0.9rem' }}
              >
                Weekly Passes
              </button>
            </Link>
            <Link to="/track-order">
              <button
                style={{
                  padding: '14px 24px',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontFamily: 'Orbitron, monospace',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  transition: 'all 0.2s',
                }}
              >
                Track Order
              </button>
            </Link>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '32px', marginTop: '48px', flexWrap: 'wrap' }}>
            {[
              { val: '50K+', label: 'Orders Delivered' },
              { val: '< 2min', label: 'Avg Delivery Time' },
              { val: '4.9★', label: 'Average Rating' },
              { val: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-gaming" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--blue-neon)' }}>{stat.val}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED OFFERS */}
      <section style={{ padding: '80px 24px 60px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="font-gaming" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
            ★ Limited Time Deals ★
          </div>
          <h2 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
            Featured <span className="text-gradient-blue">Offers</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {[
            {
              title: 'Bulk Diamond Pack',
              desc: 'Buy 1025 Diamonds + 51 Bonus',
              originalPrice: '₹1,550',
              price: '₹1,300',
              discount: '16% OFF',
              color: '#00c8ff',
              icon: '💎',
              href: '/topup',
            },
            {
              title: 'Starlight Pass Deal',
              desc: '300 Diamonds + Exclusive Skin',
              originalPrice: '₹400',
              price: '₹280',
              discount: '30% OFF',
              color: '#a855f7',
              icon: '⭐',
              href: '/weekly-pass',
            },
            {
              title: 'New Player Bundle',
              desc: '112 Diamonds + Weekly Pass + Extras',
              originalPrice: '₹320',
              price: '₹199',
              discount: '38% OFF',
              color: '#f59e0b',
              icon: '🎮',
              href: '/topup',
            },
          ].map((offer) => (
            <Link key={offer.title} to={offer.href} style={{ textDecoration: 'none' }}>
              <div
                className="glass-card diamond-card"
                style={{
                  padding: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Shimmer overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(135deg, ${offer.color}08 0%, transparent 60%)`,
                  pointerEvents: 'none',
                }} />
                <div style={{
                  position: 'absolute', top: 0, right: 0,
                  background: `linear-gradient(135deg, ${offer.color}, ${offer.color}88)`,
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '0 16px 0 12px',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                }}>
                  {offer.discount}
                </div>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{offer.icon}</div>
                <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {offer.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>{offer.desc}</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  <span className="font-gaming" style={{ fontSize: '1.5rem', fontWeight: 800, color: offer.color }}>{offer.price}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>{offer.originalPrice}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DIAMOND PACKAGES */}
      <section style={{ padding: '20px 24px 80px', maxWidth: '1280px', margin: '0 auto' }}>
        <div className="section-divider" style={{ marginBottom: '60px' }} />
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="font-gaming" style={{ fontSize: '0.7rem', color: 'var(--blue-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
            💎 Instant Top-Up
          </div>
          <h2 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
            Diamond <span className="text-gradient-blue">Packages</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '0.95rem' }}>
            All packages include bonus diamonds. Delivered to your account instantly.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '16px',
        }}>
          {diamondPackages.slice(0, 8).map((pkg) => (
            <div
              key={pkg.id}
              className={`glass-card diamond-card ${pkg.popular ? 'popular' : ''}`}
              style={{
                padding: '20px',
                position: 'relative',
                overflow: 'hidden',
                border: pkg.popular
                  ? '1px solid rgba(168, 85, 247, 0.4)'
                  : pkg.bestValue
                  ? '1px solid rgba(245, 158, 11, 0.35)'
                  : undefined,
                boxShadow: pkg.popular
                  ? '0 0 30px rgba(168, 85, 247, 0.12)'
                  : pkg.bestValue
                  ? '0 0 30px rgba(245, 158, 11, 0.1)'
                  : undefined,
              }}
            >
              {pkg.badge && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  background: pkg.popular
                    ? 'linear-gradient(90deg, #7c3aed, #a855f7)'
                    : pkg.bestValue
                    ? 'linear-gradient(90deg, #b45309, #f59e0b)'
                    : 'linear-gradient(90deg, #0088bb, #00c8ff)',
                  padding: '4px',
                  textAlign: 'center',
                  fontFamily: 'Orbitron, monospace',
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  color: 'white',
                  letterSpacing: '0.1em',
                }}>
                  {pkg.badge}
                </div>
              )}
              <div style={{ paddingTop: pkg.badge ? '20px' : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <DiamondIcon size={28} />
                  <div>
                    <div className="font-gaming" style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
                      {pkg.diamonds}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--blue-neon)', fontWeight: 600 }}>diamonds</div>
                  </div>
                </div>
                {pkg.bonus > 0 && (
                  <div style={{
                    background: 'rgba(34, 197, 94, 0.1)',
                    border: '1px solid rgba(34, 197, 94, 0.2)',
                    borderRadius: '6px',
                    padding: '3px 8px',
                    fontSize: '0.72rem',
                    color: '#22c55e',
                    fontWeight: 600,
                    display: 'inline-block',
                    marginBottom: '12px',
                  }}>
                    +{pkg.bonus} bonus
                  </div>
                )}
                <div style={{ marginBottom: '14px' }}>
                  <div className="font-gaming" style={{ fontSize: '1.3rem', fontWeight: 800, color: pkg.popular ? 'var(--purple-neon)' : pkg.bestValue ? 'var(--gold)' : 'var(--blue-neon)' }}>
                    ₹{pkg.price}
                  </div>
                  {pkg.originalPrice && (
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      ₹{pkg.originalPrice}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleAdd(pkg)}
                  className={pkg.popular ? 'btn-neon-purple' : pkg.bestValue ? 'btn-neon-gold' : 'btn-neon-blue'}
                  style={{
                    width: '100%',
                    padding: '9px',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    transition: 'all 0.2s',
                  }}
                >
                  {addedId === pkg.id ? '✓ Added!' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link to="/topup">
            <button
              style={{
                padding: '13px 36px',
                borderRadius: '10px',
                background: 'rgba(0, 200, 255, 0.06)',
                border: '1px solid rgba(0, 200, 255, 0.25)',
                color: 'var(--blue-neon)',
                fontFamily: 'Orbitron, monospace',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                letterSpacing: '0.05em',
              }}
            >
              View All Packages →
            </button>
          </Link>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section style={{
        padding: '80px 24px',
        background: 'rgba(8, 13, 26, 0.6)',
        borderTop: '1px solid rgba(0, 200, 255, 0.06)',
        borderBottom: '1px solid rgba(0, 200, 255, 0.06)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <div className="font-gaming" style={{ fontSize: '0.7rem', color: 'var(--purple-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
              Why We're Different
            </div>
            <h2 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
              Why Choose <span className="text-gradient-purple">Credit Boost</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {[
              {
                icon: <Zap size={28} color="#00c8ff" />,
                title: 'Instant Delivery',
                desc: 'Diamonds credited to your account within 30 seconds to 2 minutes. No waiting, no delays.',
                color: '#00c8ff',
              },
              {
                icon: <Shield size={28} color="#a855f7" />,
                title: '100% Secure',
                desc: 'Authorized reseller. Your account details are never stored. SSL encrypted payments.',
                color: '#a855f7',
              },
              {
                icon: <TrendingUp size={28} color="#f59e0b" />,
                title: 'Lowest Prices',
                desc: 'Guaranteed best price in India. Up to 40% cheaper than official in-game store.',
                color: '#f59e0b',
              },
              {
                icon: <Headphones size={28} color="#22c55e" />,
                title: '24/7 Support',
                desc: 'Real humans on WhatsApp, not bots. Average response time under 2 minutes.',
                color: '#22c55e',
              },
              {
                icon: <Clock size={28} color="#ec4899" />,
                title: 'All Servers',
                desc: 'India, Bangladesh, Nepal, Sri Lanka, Malaysia and more. Any MLBB server covered.',
                color: '#ec4899',
              },
              {
                icon: <Check size={28} color="#00c8ff" />,
                title: 'Easy Payment',
                desc: 'UPI, Razorpay, Paytm, PhonePe. All major Indian payment methods accepted.',
                color: '#00c8ff',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="glass-card"
                style={{
                  padding: '28px',
                  transition: 'transform 0.2s, border-color 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = `${feat.color}44`
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                  ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 200, 255, 0.25)'
                }}
              >
                <div style={{
                  width: 52, height: 52,
                  borderRadius: '12px',
                  background: `${feat.color}15`,
                  border: `1px solid ${feat.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  {feat.icon}
                </div>
                <h3 className="font-gaming" style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  {feat.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="font-gaming" style={{ fontSize: '0.7rem', color: 'var(--gold)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
            ★★★★★ Reviews
          </div>
          <h2 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
            What Players <span className="text-gradient-gold">Say</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {reviews.map((r) => (
            <div key={r.id} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', gap: '4px' }}>
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, flex: 1 }}>
                "{r.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{
                  width: 36, height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(0,200,255,0.2), rgba(168,85,247,0.2))',
                  border: '1px solid rgba(0, 200, 255, 0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.9rem', fontWeight: 700, color: 'var(--blue-neon)',
                  fontFamily: 'Orbitron, monospace',
                }}>
                  {r.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{r.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.game} · {r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{
        padding: '80px 24px',
        background: 'rgba(8, 13, 26, 0.4)',
        borderTop: '1px solid rgba(168, 85, 247, 0.08)',
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="font-gaming" style={{ fontSize: '0.7rem', color: 'var(--blue-neon)', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
              Got Questions?
            </div>
            <h2 className="font-gaming" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, color: 'var(--text-primary)' }}>
              Frequently Asked <span className="text-gradient-blue">Questions</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%',
                    padding: '18px 20px',
                    background: openFaq === i ? 'rgba(0, 200, 255, 0.05)' : 'transparent',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontFamily: 'Rajdhani, sans-serif',
                    fontWeight: 700,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    textAlign: 'left',
                  }}
                >
                  <span>{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp size={18} color="var(--blue-neon)" />
                    : <ChevronDown size={18} color="var(--text-muted)" />
                  }
                </button>
                {openFaq === i && (
                  <div style={{
                    padding: '0 20px 18px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                    borderTop: '1px solid rgba(0, 200, 255, 0.08)',
                    paddingTop: '14px',
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: '80px 24px' }}>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            background: 'linear-gradient(135deg, rgba(0, 136, 187, 0.15) 0%, rgba(124, 58, 237, 0.15) 100%)',
            border: '1px solid rgba(0, 200, 255, 0.2)',
            borderRadius: '20px',
            padding: 'clamp(32px, 5vw, 60px)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(0, 200, 255, 0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>💎</div>
          <h2 className="font-gaming" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
            Ready to Dominate?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', fontSize: '1rem', lineHeight: 1.6 }}>
            Join 50,000+ MLBB players who trust Credit Boost Store for their diamond top-ups.
            Fast, safe, and always the best price.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/topup">
              <button className="btn-neon-blue" style={{ padding: '14px 36px', borderRadius: '10px', fontSize: '0.9rem' }}>
                Buy Diamonds Now
              </button>
            </Link>
            <Link to="/contact">
              <button style={{
                padding: '14px 28px', borderRadius: '10px', fontSize: '0.9rem',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontFamily: 'Orbitron, monospace',
                fontWeight: 600,
                letterSpacing: '0.05em',
              }}>
                Contact Support
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
