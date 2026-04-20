import { Link } from 'react-router-dom'
import { Zap, Trophy, Target, Clock, ChevronRight, Star, Users, BookOpen } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

const CATEGORIES = [
  { name: 'Science', emoji: '🔬', color: 'var(--neon-cyan)' },
  { name: 'Technology', emoji: '💻', color: 'var(--neon-purple)' },
  { name: 'Mathematics', emoji: '📐', color: 'var(--neon-green)' },
  { name: 'History', emoji: '🏛️', color: 'var(--neon-orange)' },
  { name: 'Geography', emoji: '🌍', color: 'var(--neon-cyan)' },
  { name: 'General', emoji: '🌟', color: 'var(--neon-pink)' },
]

const STATS = [
  { label: 'Active Quizzes', value: '50+', icon: <BookOpen size={20} /> },
  { label: 'Questions', value: '500+', icon: <Target size={20} /> },
  { label: 'Players', value: '1000+', icon: <Users size={20} /> },
  { label: 'Avg. Score', value: '72%', icon: <Star size={20} /> },
]

export default function HomePage() {
  const { user } = useAuthStore()

  return (
    <div>
      {/* Hero */}
      <section style={{
        padding: '100px 0 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.3,
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)',
        }} />

        <div className="container" style={{ position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px',
            background: 'rgba(0,245,255,0.08)',
            border: '1px solid rgba(0,245,255,0.2)',
            borderRadius: 999,
            marginBottom: 32,
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--neon-cyan)',
          }}>
            <Zap size={12} />
            NEXT-GEN QUIZ PLATFORM
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: '-0.02em',
          }}>
            MASTER YOUR
            <br />
            <span style={{
              background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              KNOWLEDGE
            </span>
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: 520,
            margin: '0 auto 48px',
            lineHeight: 1.7,
          }}>
            Challenge yourself with expertly crafted quizzes across science, tech, history and more.
            Earn points. Climb the ranks. Prove your intellect.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/quizzes" className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '14px 32px' }}>
              <BookOpen size={18} />
              Browse Quizzes
              <ChevronRight size={16} />
            </Link>
            {!user && (
              <Link to="/register" className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '14px 32px' }}>
                Join Free
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
            {STATS.map((stat, i) => (
              <div key={i} style={{
                padding: '28px 24px',
                textAlign: 'center',
                borderRight: i < 3 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{ color: 'var(--neon-cyan)', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ marginBottom: 48, textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 12 }}>
              EXPLORE <span className="glow-text-cyan">CATEGORIES</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Find your domain of expertise</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/quizzes?category=${cat.name.toUpperCase()}`}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                  padding: '28px 20px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  textDecoration: 'none',
                  transition: 'var(--transition)',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = cat.color
                  e.currentTarget.style.background = 'var(--bg-card-hover)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--bg-card)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <span style={{ fontSize: '2rem' }}>{cat.emoji}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 600, color: cat.color, letterSpacing: '0.08em' }}>
                  {cat.name.toUpperCase()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section style={{ padding: '0 0 80px' }}>
          <div className="container">
            <div style={{
              background: 'linear-gradient(135deg, rgba(0,245,255,0.05), rgba(180,79,255,0.05))',
              border: '1px solid var(--border-glow)',
              borderRadius: 16,
              padding: '60px 40px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -40, right: -40,
                width: 200, height: 200,
                background: 'radial-gradient(circle, rgba(180,79,255,0.15), transparent 70%)',
                borderRadius: '50%',
              }} />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, marginBottom: 16 }}>
                READY TO <span className="glow-text-purple">COMPETE?</span>
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 440, margin: '0 auto 32px' }}>
                Create a free account to track your progress, earn points, and climb the global leaderboard.
              </p>
              <Link to="/register" className="btn btn-primary" style={{ padding: '14px 40px', fontSize: '0.9rem' }}>
                <Trophy size={18} />
                Start Competing
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
