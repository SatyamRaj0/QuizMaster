import { useParams, useLocation, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { attemptApi } from '../api'
import { CheckCircle, XCircle, Trophy, Zap, Clock, RotateCcw, Home, ChevronDown, ChevronUp, Star } from 'lucide-react'

function ScoreRing({ percentage }) {
  const r = 54
  const circ = 2 * Math.PI * r
  const offset = circ - (percentage / 100) * circ
  const color = percentage >= 80 ? 'var(--neon-green)' : percentage >= 60 ? 'var(--neon-cyan)' : percentage >= 40 ? 'var(--neon-orange)' : 'var(--neon-pink)'

  return (
    <div style={{ position: 'relative', width: 140, height: 140 }}>
      <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--bg-secondary)" strokeWidth="10" />
        <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${color})` }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, color }}>{percentage}%</span>
      </div>
    </div>
  )
}

export default function ResultPage() {
  const { attemptId } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [result, setResult] = useState(state?.result || null)
  const [quizTitle] = useState(state?.quizTitle || 'Quiz')
  const [loading, setLoading] = useState(!result)
  const [expandedIdx, setExpandedIdx] = useState(null)

  useEffect(() => {
    if (!result) {
      attemptApi.getMyAttempts()
        .then(({ data }) => {
          const found = data.find(a => a.attemptId === parseInt(attemptId))
          if (found) setResult(found)
        })
        .finally(() => setLoading(false))
    }
  }, [])

  if (loading) return <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Loading results...</span></div>
  if (!result) return <div className="container" style={{ padding: 40 }}>Result not found.</div>

  const { percentage, passed, correctAnswers, totalQuestions, pointsEarned, timeTakenSeconds, feedback } = result
  const formatTime = (s) => `${Math.floor(s / 60)}m ${s % 60}s`
  const grade = percentage >= 90 ? 'S' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'F'
  const gradeColor = percentage >= 80 ? 'var(--neon-green)' : percentage >= 60 ? 'var(--neon-cyan)' : 'var(--neon-pink)'

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 760 }}>
      {/* Result hero */}
      <div style={{
        background: passed ? 'linear-gradient(135deg, rgba(0,255,136,0.05), rgba(0,245,255,0.05))' : 'linear-gradient(135deg, rgba(255,45,120,0.05), rgba(255,107,53,0.05))',
        border: `1px solid ${passed ? 'rgba(0,255,136,0.3)' : 'rgba(255,45,120,0.3)'}`,
        borderRadius: 16, padding: '48px 40px',
        textAlign: 'center', marginBottom: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 200, height: 200, background: `radial-gradient(circle, ${passed ? 'rgba(0,255,136,0.1)' : 'rgba(255,45,120,0.1)'}, transparent 70%)`, borderRadius: '50%' }} />

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <ScoreRing percentage={Math.round(percentage)} />
          </div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: passed ? 'rgba(0,255,136,0.1)' : 'rgba(255,45,120,0.1)',
            border: `1px solid ${passed ? 'rgba(0,255,136,0.3)' : 'rgba(255,45,120,0.3)'}`,
            borderRadius: 999, padding: '8px 20px', marginBottom: 20,
          }}>
            {passed ? <Trophy size={18} color="var(--neon-green)" /> : <XCircle size={18} color="var(--neon-pink)" />}
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 700, color: passed ? 'var(--neon-green)' : 'var(--neon-pink)', letterSpacing: '0.08em' }}>
              {passed ? 'PASSED' : 'FAILED'}
            </span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 6, letterSpacing: '0.03em' }}>
            {quizTitle}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 32 }}>
            {passed ? '🎉 Excellent work! Keep climbing!' : '💪 Keep practicing — you\'ll get there!'}
          </p>

          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { icon: <CheckCircle size={18} />, label: 'Correct', value: `${correctAnswers}/${totalQuestions}`, color: 'var(--neon-green)' },
              { icon: <Zap size={18} />, label: 'Points', value: `+${pointsEarned}`, color: 'var(--neon-cyan)' },
              { icon: <Clock size={18} />, label: 'Time', value: formatTime(timeTakenSeconds), color: 'var(--neon-purple)' },
              { icon: <Star size={18} />, label: 'Grade', value: grade, color: gradeColor },
            ].map((s, i) => (
              <div key={i} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: '16px 12px' }}>
                <div style={{ color: s.color, marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 4, textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
        <button className="btn btn-outline" onClick={() => navigate(-2)} style={{ flex: 1, justifyContent: 'center' }}>
          <RotateCcw size={16} /> Try Again
        </button>
        <Link to="/quizzes" className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>
          <Home size={16} /> More Quizzes
        </Link>
        <Link to="/dashboard" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
          <Trophy size={16} /> My Dashboard
        </Link>
      </div>

      {/* Detailed feedback */}
      {feedback && feedback.length > 0 && (
        <div className="card">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.06em', marginBottom: 20, color: 'var(--text-secondary)' }}>
            QUESTION REVIEW
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {feedback.map((fb, i) => (
              <div key={i} style={{
                background: 'var(--bg-secondary)',
                border: `1px solid ${fb.correct ? 'rgba(0,255,136,0.2)' : 'rgba(255,45,120,0.2)'}`,
                borderRadius: 10, overflow: 'hidden',
              }}>
                <button
                  onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                  style={{
                    width: '100%', background: 'none', border: 'none', padding: '14px 18px',
                    display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  <div style={{ minWidth: 24 }}>
                    {fb.correct
                      ? <CheckCircle size={18} color="var(--neon-green)" />
                      : <XCircle size={18} color="var(--neon-pink)" />
                    }
                  </div>
                  <span style={{ flex: 1, fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                    {i + 1}. {fb.questionText}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: fb.correct ? 'var(--neon-green)' : 'var(--text-muted)' }}>
                    {fb.correct ? `+${fb.pointsEarned}` : '0'} pts
                  </span>
                  {expandedIdx === i ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
                </button>

                {expandedIdx === i && (
                  <div style={{ padding: '0 18px 18px', borderTop: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', minWidth: 80 }}>YOUR ANS:</span>
                        <span style={{ fontSize: '0.85rem', color: fb.correct ? 'var(--neon-green)' : 'var(--neon-pink)' }}>
                          {fb.userAnswer || '(not answered)'}
                        </span>
                      </div>
                      {!fb.correct && (
                        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', minWidth: 80 }}>CORRECT:</span>
                          <span style={{ fontSize: '0.85rem', color: 'var(--neon-green)' }}>{fb.correctAnswer}</span>
                        </div>
                      )}
                      {fb.explanation && (
                        <div style={{ background: 'rgba(0,245,255,0.05)', border: '1px solid rgba(0,245,255,0.1)', borderRadius: 8, padding: '10px 14px', marginTop: 4 }}>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                            💡 {fb.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
