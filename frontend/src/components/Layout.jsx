import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Zap, Trophy, BookOpen, PlusCircle, User, LogOut, LogIn, Menu, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Layout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const navLinks = [
    { to: '/quizzes', label: 'Quizzes', icon: <BookOpen size={16} /> },
    { to: '/leaderboard', label: 'Leaderboard', icon: <Trophy size={16} /> },
    ...(user ? [
      { to: '/dashboard', label: 'Dashboard', icon: <User size={16} /> },
      { to: '/create', label: 'Create', icon: <PlusCircle size={16} /> },
    ] : []),
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{
        background: 'rgba(5, 8, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36,
              background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={20} color="#050810" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.05em' }}>
              QUIZ<span style={{ color: 'var(--neon-cyan)' }}>MASTER</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 14px',
                  borderRadius: 8,
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: isActive(link.to) ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                  background: isActive(link.to) ? 'rgba(0,245,255,0.08)' : 'transparent',
                  transition: 'var(--transition)',
                }}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {user ? (
              <>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  fontSize: '0.8rem',
                }}>
                  <Zap size={14} color="var(--neon-cyan)" />
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--neon-cyan)' }}>
                    {user.totalPoints?.toLocaleString() ?? 0}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>pts</span>
                </div>
                <button className="btn btn-ghost" onClick={handleLogout} style={{ padding: '8px 12px', fontSize: '0.8rem' }}>
                  <LogOut size={15} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
                  <LogIn size={15} />
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '24px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        fontFamily: 'var(--font-mono)',
      }}>
        © 2024 QUIZMASTER — EXPAND YOUR MIND
      </footer>
    </div>
  )
}
