import { useState, useEffect } from 'react'
import { userApi } from '../api'
import { useAuthStore } from '../store/authStore'
import { Trophy, Zap, BookOpen, Flame, Crown, Medal } from 'lucide-react'

const RANK_ICONS = {
  1: <Crown size={20} color="#FFD700" />,
  2: <Medal size={20} color="#C0C0C0" />,
  3: <Medal size={20} color="#CD7F32" />,
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()

  useEffect(() => {
    userApi.getLeaderboard().then(({ data }) => setEntries(data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 800 }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, background: 'linear-gradient(135deg, #FFD700, var(--neon-orange))', borderRadius: 16, marginBottom: 20, boxShadow: '0 0 30px rgba(255,215,0,0.3)' }}>
          <Trophy size={32} color="#050810" strokeWidth={2.5} />
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, letterSpacing: '0.05em', marginBottom: 8 }}>
          GLOBAL <span style={{ color: '#FFD700', textShadow: '0 0 20px rgba(255,215,0,0.5)' }}>LEADERBOARD</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>The greatest quiz masters on Earth</p>
      </div>

      {/* Top 3 podium */}
      {!loading && entries.length >= 3 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 32, alignItems: 'flex-end' }}>
          {[entries[1], entries[0], entries[2]].map((e, idx) => {
            const actualRank = idx === 0 ? 2 : idx === 1 ? 1 : 3
            const heights = ['160px', '200px', '140px']
            const colors = ['#C0C0C0', '#FFD700', '#CD7F32']
            const glows = ['rgba(192,192,192,0.2)', 'rgba(255,215,0,0.2)', 'rgba(205,127,50,0.2)']
            if (!e) return <div key={idx} />
            return (
              <div key={e.username} style={{
                background: `linear-gradient(135deg, var(--bg-card), var(--bg-card-hover))`,
                border: `1px solid ${colors[idx]}44`,
                borderRadius: 14,
                padding: '20px 16px',
                textAlign: 'center',
                height: heights[idx],
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: 6,
                boxShadow: `0 4px 24px ${glows[idx]}`,
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)', width: 100, height: 100, background: `radial-gradient(circle, ${glows[idx]}, transparent 70%)`, borderRadius: '50%' }} />
                <div style={{ fontSize: '1.4rem', marginBottom: 2 }}>
                  {RANK_ICONS[actualRank]}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: colors[idx], letterSpacing: '0.05em' }}>
                  {e.username}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: colors[idx], fontWeight: 700 }}>
                  {e.totalPoints.toLocaleString()}
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: 3 }}>pts</span>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {e.quizzesCompleted} quizzes
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Full table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 80px', gap: 8, fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span>Rank</span>
          <span>Player</span>
          <span style={{ textAlign: 'right' }}>Points</span>
          <span style={{ textAlign: 'right' }}>Quizzes</span>
          <span style={{ textAlign: 'right' }}>Streak</span>
        </div>

        {loading ? (
          <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Loading...</div>
        ) : entries.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>No entries yet. Be the first!</div>
        ) : (
          entries.map((entry, i) => {
            const isMe = user?.username === entry.username
            const rankColor = entry.rank === 1 ? '#FFD700' : entry.rank === 2 ? '#C0C0C0' : entry.rank === 3 ? '#CD7F32' : 'var(--text-muted)'

            return (
              <div key={entry.username} style={{
                display: 'grid', gridTemplateColumns: '60px 1fr 120px 100px 80px', gap: 8,
                padding: '16px 20px',
                borderBottom: '1px solid var(--border)',
                background: isMe ? 'rgba(0,245,255,0.04)' : 'transparent',
                borderLeft: isMe ? '3px solid var(--neon-cyan)' : '3px solid transparent',
                alignItems: 'center',
                transition: 'var(--transition)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {RANK_ICONS[entry.rank] || (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: rankColor, fontWeight: 700 }}>
                      #{entry.rank}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 32, height: 32,
                    background: `hsl(${(entry.username.charCodeAt(0) * 47) % 360}, 60%, 25%)`,
                    border: `1px solid hsl(${(entry.username.charCodeAt(0) * 47) % 360}, 60%, 40%)`,
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 700,
                    color: `hsl(${(entry.username.charCodeAt(0) * 47) % 360}, 80%, 75%)`,
                  }}>
                    {entry.username[0].toUpperCase()}
                  </div>
                  <div>
                    <span style={{ fontSize: '0.9rem', color: isMe ? 'var(--neon-cyan)' : 'var(--text-primary)', fontWeight: isMe ? 600 : 400 }}>
                      {entry.username}
                    </span>
                    {isMe && <span style={{ marginLeft: 8, fontSize: '0.65rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)', background: 'rgba(0,245,255,0.1)', padding: '1px 6px', borderRadius: 3 }}>YOU</span>}
                  </div>
                </div>

                <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--neon-cyan)', fontWeight: 600 }}>
                  <Zap size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                  {entry.totalPoints.toLocaleString()}
                </div>

                <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                  <BookOpen size={12} />
                  {entry.quizzesCompleted}
                </div>

                <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: entry.streak > 0 ? 'var(--neon-orange)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                  {entry.streak > 0 && <Flame size={12} />}
                  {entry.streak}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
