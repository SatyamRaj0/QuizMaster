import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { quizApi } from '../api'
import { useAuthStore } from '../store/authStore'
import { Clock, Target, Users, Trophy, Play, ArrowLeft, CheckCircle, BarChart2, Zap } from 'lucide-react'
import toast from 'react-hot-toast'

const diffColor = (d) => ({ EASY: 'var(--neon-green)', MEDIUM: 'var(--neon-cyan)', HARD: 'var(--neon-orange)', EXPERT: 'var(--neon-pink)' }[d] || 'var(--neon-cyan)')
const diffClass = (d) => `badge badge-${({ EASY: 'easy', MEDIUM: 'medium', HARD: 'hard', EXPERT: 'expert' }[d] || 'medium')}`

export default function QuizDetailPage() {
  const { id } = useParams()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    quizApi.getById(id).then(({ data }) => setQuiz(data)).catch(() => toast.error('Quiz not found')).finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Loading quiz...</span>
    </div>
  )
  if (!quiz) return <div className="container" style={{ padding: '60px 24px', color: 'var(--text-muted)' }}>Quiz not found.</div>

  const totalPoints = quiz.questions?.reduce((s, q) => s + q.points, 0) || 0
  const formatTime = (s) => `${Math.floor(s / 60)}m ${s % 60}s`

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 860 }}>
      <Link to="/quizzes" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.85rem', marginBottom: 32 }}>
        <ArrowLeft size={15} /> Back to Quizzes
      </Link>

      {/* Hero card */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-glow)',
        borderRadius: 16,
        padding: '40px',
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: `linear-gradient(90deg, ${diffColor(quiz.difficulty)}, transparent)`,
        }} />
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, background: `radial-gradient(circle, ${diffColor(quiz.difficulty)}22, transparent 70%)`, borderRadius: '50%' }} />

        <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          <span className="badge badge-category">{quiz.category}</span>
          <span className={diffClass(quiz.difficulty)}>{quiz.difficulty}</span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, letterSpacing: '0.03em', marginBottom: 12 }}>
          {quiz.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 32, maxWidth: 560 }}>
          {quiz.description}
        </p>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { icon: <Target size={16} />, label: 'Questions', value: quiz.questions?.length || 0 },
            { icon: <Clock size={16} />, label: 'Time Limit', value: formatTime(quiz.timeLimitSeconds) },
            { icon: <Trophy size={16} />, label: 'Pass Score', value: `${quiz.passingScore}%` },
            { icon: <Zap size={16} />, label: 'Max Points', value: totalPoints },
            { icon: <Users size={16} />, label: 'Attempts', value: quiz.totalAttempts },
            { icon: <BarChart2 size={16} />, label: 'Avg Score', value: `${quiz.averageScore}%` },
          ].map((s, i) => (
            <div key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.75rem', marginBottom: 4, fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                {s.icon} {s.label}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {user ? (
            <button className="btn btn-primary" onClick={() => navigate(`/play/${quiz.id}`)} style={{ padding: '14px 36px', fontSize: '0.9rem' }}>
              <Play size={18} fill="currentColor" />
              Start Quiz
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ padding: '14px 36px', fontSize: '0.9rem' }}>
              <Play size={18} />
              Login to Play
            </Link>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Created by <span style={{ color: 'var(--neon-cyan)' }}>@{quiz.createdBy}</span>
          </div>
        </div>
      </div>

      {/* Questions preview */}
      <div className="card">
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.05em', marginBottom: 20, color: 'var(--text-secondary)' }}>
          QUESTION PREVIEW
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {quiz.questions?.map((q, i) => (
            <div key={q.id} style={{
              display: 'flex', alignItems: 'flex-start', gap: 16,
              padding: '14px 16px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: 8,
            }}>
              <div style={{
                minWidth: 28, height: 28,
                background: 'rgba(0,245,255,0.1)',
                border: '1px solid rgba(0,245,255,0.2)',
                borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 600,
              }}>
                {i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{q.text}</div>
                <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {q.type?.replace('_', ' ')}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-mono)' }}>
                    +{q.points}pts
                  </span>
                </div>
              </div>
              <CheckCircle size={16} style={{ color: 'var(--border)', marginTop: 2 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
