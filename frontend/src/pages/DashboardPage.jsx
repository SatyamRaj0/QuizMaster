import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { userApi } from '../api'
import { useAuthStore } from '../store/authStore'
import { Trophy, Zap, Target, TrendingUp, BookOpen, CheckCircle, XCircle, Clock } from 'lucide-react'

function StatCard({ icon, label, value, color, sub }) {
  return (
    <div className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, background: `radial-gradient(circle, ${color}22, transparent 70%)`, borderRadius: '50%' }} />
      <div style={{ color, marginBottom: 12, display: 'flex', justifyContent: 'center' }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6, textTransform: 'uppercase', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>{label}</div>
      {sub && <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>{sub}</div>}
    </div>
  )
}

export default function DashboardPage() {
  const { user, updateUser } = useAuthStore()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    userApi.getMe()
      .then(({ data }) => {
        setStats(data)
        updateUser({ totalPoints: data.totalPoints, quizzesCompleted: data.quizzesCompleted, streak: data.streak })
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Loading dashboard...</span>
    </div>
  )

  const formatTime = (d) => {
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>WELCOME BACK</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, letterSpacing: '0.04em' }}>
            {user?.username?.toUpperCase()}
            {stats?.streak > 0 && <span style={{ fontSize: '0.9rem', color: 'var(--neon-orange)', marginLeft: 14 }}>🔥 {stats.streak} streak</span>}
          </h1>
          <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Global rank:
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--neon-cyan)' }}>
              #{stats?.rank || '—'}
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/quizzes" className="btn btn-outline">
            <BookOpen size={16} /> Take a Quiz
          </Link>
          <Link to="/create" className="btn btn-primary">
            <Zap size={16} /> Create Quiz
          </Link>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16, marginBottom: 40 }}>
        <StatCard icon={<Zap size={24} />} label="Total Points" value={(stats?.totalPoints || 0).toLocaleString()} color="var(--neon-cyan)" />
        <StatCard icon={<BookOpen size={24} />} label="Quizzes Done" value={stats?.quizzesCompleted || 0} color="var(--neon-purple)" />
        <StatCard icon={<Target size={24} />} label="Avg Score" value={`${stats?.averageScore || 0}%`} color="var(--neon-green)" />
        <StatCard icon={<Trophy size={24} />} label="Global Rank" value={`#${stats?.rank || '—'}`} color="var(--neon-orange)" />
      </div>

      {/* Recent attempts */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--text-secondary)' }}>
            RECENT ACTIVITY
          </h2>
          <Link to="/quizzes" style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', textDecoration: 'none' }}>Browse more →</Link>
        </div>

        {!stats?.recentAttempts?.length ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            <BookOpen size={40} style={{ marginBottom: 12, opacity: 0.3 }} />
            <p style={{ marginBottom: 16 }}>No quizzes taken yet.</p>
            <Link to="/quizzes" className="btn btn-primary">Start Your First Quiz</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {stats.recentAttempts.map((a, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '14px 18px',
                background: 'var(--bg-secondary)',
                border: `1px solid ${a.passed ? 'rgba(0,255,136,0.15)' : 'rgba(255,45,120,0.15)'}`,
                borderRadius: 10,
              }}>
                <div style={{ minWidth: 36 }}>
                  {a.passed
                    ? <CheckCircle size={22} color="var(--neon-green)" />
                    : <XCircle size={22} color="var(--neon-pink)" />
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {a.quizTitle}
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={11} /> {formatTime(a.completedAt)}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: a.passed ? 'var(--neon-green)' : 'var(--neon-pink)' }}>
                    {a.percentage}%
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
                    +{a.pointsEarned} pts
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
