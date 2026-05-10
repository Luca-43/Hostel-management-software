import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const features = [
    { icon: '🚪', title: 'Room Management', desc: 'Track every unit — vacant, occupied, or under maintenance — in one glance.' },
    { icon: '👤', title: 'Tenant Records', desc: 'Store tenant details, contacts, and lease info securely per account.' },
    { icon: '💳', title: 'Rent Payments', desc: 'Record M-Pesa or bank payments and export statements instantly.' },
    { icon: '🔧', title: 'Maintenance Logs', desc: 'Log issues, set priority, and mark repairs resolved with one click.' },
  ];

  return (
    <div
      style={{
        fontFamily: "'Syne', 'DM Sans', sans-serif",
        background: '#0B0D17',
        minHeight: '100vh',
        color: '#fff',
        overflow: 'hidden',
      }}
    >
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap"
        rel="stylesheet"
      />

      {/* Background grid + glow */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: `
          radial-gradient(ellipse 80% 60% at 60% -10%, rgba(57,255,20,0.12) 0%, transparent 65%),
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        pointerEvents: 'none',
      }} />

      {/* NAV */}
      <nav style={{
        position: 'relative', zIndex: 10,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '24px 48px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32,
            background: '#39FF14',
            borderRadius: 8,
            boxShadow: '0 0 18px #39FF14',
          }} />
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px' }}>Luca Pilot</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#fff', border: '1px solid rgba(255,255,255,0.12)',
              padding: '10px 22px', borderRadius: 10,
              fontFamily: 'inherit', fontWeight: 600, fontSize: 14,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
          >
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            style={{
              background: '#39FF14',
              color: '#0B0D17', border: 'none',
              padding: '10px 22px', borderRadius: 10,
              fontFamily: 'inherit', fontWeight: 700, fontSize: 14,
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: '0 0 20px rgba(57,255,20,0.35)',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 32px rgba(57,255,20,0.6)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(57,255,20,0.35)')}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center',
        padding: '100px 24px 80px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}>
        <div style={{
          display: 'inline-block',
          background: 'rgba(57,255,20,0.1)',
          border: '1px solid rgba(57,255,20,0.3)',
          color: '#39FF14',
          padding: '6px 16px', borderRadius: 100,
          fontSize: 12, fontWeight: 700, letterSpacing: 1,
          textTransform: 'uppercase', marginBottom: 28,
        }}>
          Built for Kenyan Hostels
        </div>

        <h1 style={{
          fontSize: 'clamp(42px, 7vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-2px',
          margin: '0 auto 24px',
          maxWidth: 800,
        }}>
          Manage Your Hostel{' '}
          <span style={{
            color: '#39FF14',
            textShadow: '0 0 40px rgba(57,255,20,0.5)',
          }}>
            Without the Chaos
          </span>
        </h1>

        <p style={{
          fontSize: 18, fontWeight: 300, color: 'rgba(255,255,255,0.55)',
          maxWidth: 500, margin: '0 auto 48px', lineHeight: 1.7,
          fontFamily: "'DM Sans', sans-serif",
        }}>
          Rooms, tenants, payments, and maintenance — all in one place.
          Each admin sees only their own data.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/register')}
            style={{
              background: '#39FF14', color: '#0B0D17',
              border: 'none', padding: '16px 36px',
              borderRadius: 12, fontFamily: 'inherit',
              fontWeight: 700, fontSize: 16, cursor: 'pointer',
              boxShadow: '0 0 30px rgba(57,255,20,0.4)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 50px rgba(57,255,20,0.6)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(57,255,20,0.4)'; }}
          >
            Create Free Account →
          </button>
          <button
            onClick={() => navigate('/login')}
            style={{
              background: 'transparent', color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: '16px 36px', borderRadius: 12,
              fontFamily: 'inherit', fontWeight: 600,
              fontSize: 16, cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)')}
          >
            Sign In
          </button>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section style={{
        position: 'relative', zIndex: 10,
        maxWidth: 960, margin: '0 auto',
        padding: '0 24px 80px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
      }}>
        {features.map((f, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16, padding: '28px 24px',
              transition: 'all 0.25s',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.background = 'rgba(57,255,20,0.06)';
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(57,255,20,0.25)';
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.04)';
              (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)';
              (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 14 }}>{f.icon}</div>
            <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{f.title}</h3>
            <p style={{
              color: 'rgba(255,255,255,0.45)',
              fontSize: 13, lineHeight: 1.65,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 300, margin: 0,
            }}>
              {f.desc}
            </p>
          </div>
        ))}
      </section>

      {/* BOTTOM CTA */}
      <section style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center', padding: '0 24px 80px',
      }}>
        <div style={{
          maxWidth: 600, margin: '0 auto',
          background: 'rgba(57,255,20,0.06)',
          border: '1px solid rgba(57,255,20,0.2)',
          borderRadius: 20, padding: '48px 36px',
        }}>
          <p style={{ color: '#39FF14', fontWeight: 700, letterSpacing: 1, fontSize: 12, textTransform: 'uppercase', marginBottom: 12 }}>
            Your data, your account
          </p>
          <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.5px' }}>
            Each hostel manager gets their own private workspace
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: 28, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.65 }}>
            Register once and everything you add — rooms, tenants, payments — belongs only to you. No mixing, no leaking.
          </p>
          <button
            onClick={() => navigate('/register')}
            style={{
              background: '#39FF14', color: '#0B0D17',
              border: 'none', padding: '14px 32px',
              borderRadius: 10, fontFamily: 'inherit',
              fontWeight: 700, fontSize: 15, cursor: 'pointer',
              boxShadow: '0 0 24px rgba(57,255,20,0.35)',
            }}
          >
            Register Now — It's Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center', padding: '20px 24px 32px',
        color: 'rgba(255,255,255,0.2)', fontSize: 13,
        fontFamily: "'DM Sans', sans-serif",
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        © {new Date().getFullYear()} Luca Pilot · Built for hostel managers in Kenya
      </footer>
    </div>
  );
};

export default LandingPage;