import React, { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { MessageCircle, Mail, Phone, Clock, ChevronDown, ChevronUp, Send } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 1500)
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(34, 197, 94, 0.08) 0%, transparent 100%)',
        borderBottom: '1px solid rgba(34, 197, 94, 0.1)',
        padding: '48px 24px 40px',
        textAlign: 'center',
      }}>
        <div className="font-gaming" style={{ fontSize: '0.65rem', color: '#22c55e', letterSpacing: '0.2em', marginBottom: '10px', textTransform: 'uppercase' }}>
          🎧 Support Center
        </div>
        <h1 className="font-gaming" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Contact <span style={{ background: 'linear-gradient(135deg, #22c55e, #00c8ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Support</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '0.95rem' }}>
          Our support team is available 24/7 to help with any top-up queries, payment issues, or account concerns.
        </p>
      </div>

      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 24px' }}>
        {/* Contact Methods */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
          {[
            {
              icon: <MessageCircle size={24} color="#25d366" />,
              title: 'WhatsApp',
              desc: 'Fastest response',
              action: 'Chat Now',
              href: 'https://wa.me/919999999999',
              color: '#25d366',
              badge: '< 2 min',
            },
            {
              icon: <Mail size={24} color="#00c8ff" />,
              title: 'Email Support',
              desc: 'For detailed queries',
              action: 'Send Email',
              href: 'mailto:support@creditbooststore.com',
              color: '#00c8ff',
              badge: '< 1 hour',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#5865f2">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.079.114 18.1.132 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
              ),
              title: 'Discord',
              desc: 'Join our server',
              action: 'Join Server',
              href: '#',
              color: '#5865f2',
              badge: 'Community',
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#0088cc">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              ),
              title: 'Telegram',
              desc: 'Instant updates',
              action: 'Open Chat',
              href: '#',
              color: '#0088cc',
              badge: 'Instant',
            },
          ].map((c) => (
            <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <div
                className="glass-card"
                style={{ padding: '22px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s', height: '100%' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${c.color}55`
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${c.color}15`
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 200, 255, 0.25)'
                  ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
                }}
              >
                <div style={{
                  width: 50, height: 50,
                  borderRadius: '12px',
                  background: `${c.color}18`,
                  border: `1px solid ${c.color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 12px',
                }}>
                  {c.icon}
                </div>
                <div style={{
                  display: 'inline-block',
                  background: `${c.color}18`,
                  border: `1px solid ${c.color}35`,
                  color: c.color,
                  borderRadius: '20px',
                  padding: '2px 10px',
                  fontSize: '0.65rem',
                  fontFamily: 'Orbitron, monospace',
                  fontWeight: 600,
                  marginBottom: '8px',
                }}>
                  {c.badge}
                </div>
                <h3 style={{ fontFamily: 'Orbitron, monospace', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>{c.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '12px' }}>{c.desc}</p>
                <span style={{ color: c.color, fontSize: '0.8rem', fontWeight: 600, fontFamily: 'Orbitron, monospace' }}>{c.action} →</span>
              </div>
            </a>
          ))}
        </div>

        {/* Support Hours */}
        <div className="glass-card" style={{ padding: '20px', marginBottom: '28px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Clock size={20} color="var(--gold)" />
            <span className="font-gaming" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold)', letterSpacing: '0.05em' }}>SUPPORT HOURS</span>
          </div>
          <div style={{ height: 1, width: 1, background: 'rgba(255,255,255,0.1)', flex: 1, minWidth: '20px' }} />
          {[
            { day: 'Mon – Fri', hours: '9:00 AM – 11:00 PM' },
            { day: 'Sat – Sun', hours: '10:00 AM – 10:00 PM' },
            { day: 'WhatsApp', hours: '24 / 7' },
          ].map((h) => (
            <div key={h.day} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>{h.day}</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{h.hours}</div>
            </div>
          ))}
        </div>

        {/* Contact form */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px', letterSpacing: '0.05em' }}>
              SEND A MESSAGE
            </h3>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>✓</div>
                <h4 className="font-gaming" style={{ color: '#22c55e', fontSize: '1rem', marginBottom: '8px' }}>Message Sent!</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>We'll get back to you within 1 hour during support hours.</p>
                <button onClick={() => setSent(false)} style={{ marginTop: '16px', padding: '10px 20px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Name *</label>
                  <input className="input-gaming" type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Email *</label>
                  <input className="input-gaming" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Subject</label>
                  <select className="input-gaming" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} style={{ appearance: 'none', cursor: 'pointer' }}>
                    <option value="" style={{ background: 'var(--bg-secondary)' }}>Select a topic</option>
                    <option value="delivery" style={{ background: 'var(--bg-secondary)' }}>Diamond not received</option>
                    <option value="payment" style={{ background: 'var(--bg-secondary)' }}>Payment issue</option>
                    <option value="refund" style={{ background: 'var(--bg-secondary)' }}>Refund request</option>
                    <option value="bulk" style={{ background: 'var(--bg-secondary)' }}>Bulk order inquiry</option>
                    <option value="other" style={{ background: 'var(--bg-secondary)' }}>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '6px' }}>Message *</label>
                  <textarea
                    className="input-gaming"
                    placeholder="Describe your issue in detail. Include your Order ID if applicable."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    style={{ resize: 'vertical', minHeight: '100px' }}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-neon-blue"
                  disabled={sending}
                  style={{ padding: '13px', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: sending ? 0.7 : 1 }}
                >
                  <Send size={16} />
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* FAQ mini */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <h3 className="font-gaming" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px', letterSpacing: '0.05em' }}>
              COMMON ISSUES
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { q: 'Diamonds not received yet?', a: 'Wait up to 5 minutes. If still not received, share your Order ID on WhatsApp.' },
                { q: 'Wrong UID entered?', a: 'Contact WhatsApp immediately with your order ID. We may be able to redirect.' },
                { q: 'Payment failed but money deducted?', a: 'Share your bank transaction screenshot on WhatsApp for immediate help.' },
                { q: 'Need invoice/receipt?', a: 'Share your email and Order ID on WhatsApp. We\'ll send it within 15 minutes.' },
              ].map((item, i) => (
                <FaqMini key={i} q={item.q} a={item.a} />
              ))}
            </div>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', display: 'block', marginTop: '20px' }}
            >
              <button style={{
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #075e54, #25d366)',
                border: 'none',
                color: 'white',
                fontFamily: 'Orbitron, monospace',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 0 20px rgba(37, 211, 102, 0.3)',
              }}>
                <MessageCircle size={16} />
                Chat on WhatsApp Now
              </button>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}

function FaqMini({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderRadius: '8px', border: '1px solid rgba(0, 200, 255, 0.1)', overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          padding: '12px 14px',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 600,
          fontSize: '0.88rem',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          textAlign: 'left',
        }}
      >
        <span>{q}</span>
        {open ? <ChevronUp size={14} color="var(--blue-neon)" /> : <ChevronDown size={14} color="var(--text-muted)" />}
      </button>
      {open && (
        <div style={{ padding: '0 14px 12px', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, borderTop: '1px solid rgba(0,200,255,0.06)' }}>
          {a}
        </div>
      )}
    </div>
  )
}
