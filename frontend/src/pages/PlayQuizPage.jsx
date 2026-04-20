import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizApi, attemptApi } from '../api'
import { Clock, ChevronRight, ChevronLeft, Send, Zap, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function PlayQuizPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [started, setStarted] = useState(false)
  const startTimeRef = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    quizApi.getById(id)
      .then(({ data }) => { setQuiz(data); setTimeLeft(data.timeLimitSeconds) })
      .catch(() => toast.error('Quiz not found'))
      .finally(() => setLoading(false))
    return () => clearInterval(timerRef.current)
  }, [id])

  const handleSubmit = useCallback(async (forced = false) => {
    if (submitting) return
    setSubmitting(true)
    clearInterval(timerRef.current)
    const timeTaken = startTimeRef.current ? Math.floor((Date.now() - startTimeRef.current) / 1000) : quiz?.timeLimitSeconds
    try {
      const { data } = await attemptApi.submit({ quizId: parseInt(id), answers, timeTakenSeconds: timeTaken })
      if (forced) toast("⏱ Time's up! Submitting your answers...", { icon: '⚠️' })
      navigate(`/result/${data.attemptId}`, { state: { result: data, quizTitle: quiz.title } })
    } catch (e) {
      toast.error('Submission failed. Please try again.')
      setSubmitting(false)
    }
  }, [submitting, id, answers, quiz, navigate])

  const startQuiz = () => {
    setStarted(true)
    startTimeRef.current = Date.now()
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); handleSubmit(true); return 0 }
        return prev - 1
      })
    }, 1000)
  }

  if (loading) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Loading quiz...</span>
    </div>
  )

  if (!quiz) return <div className="container" style={{ padding: 40 }}>Quiz not found.</div>

  const questions = quiz.questions || []
  const question = questions[currentIdx]
  const totalTime = quiz.timeLimitSeconds
  const timePercent = (timeLeft / totalTime) * 100
  const timerColor = timePercent > 50 ? 'var(--neon-green)' : timePercent > 20 ? 'var(--neon-orange)' : 'var(--neon-pink)'
  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  const answeredCount = Object.keys(answers).length
  const progress = ((currentIdx + 1) / questions.length) * 100

  // Pre-start screen
  if (!started) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
        <div style={{ maxWidth: 520, width: '100%', textAlign: 'center' }}>
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-glow)',
            borderRadius: 16, padding: '48px 40px',
          }}>
            <div style={{ width: 64, height: 64, background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Zap size={32} color="#050810" strokeWidth={2.5} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: 8, letterSpacing: '0.03em' }}>
              READY TO BEGIN?
            </h1>
            <p style={{ color: 'var(--neon-cyan)', fontFamily: 'var(--font-display)', fontSize: '0.9rem', marginBottom: 32 }}>
              {quiz.title}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 36, textAlign: 'left' }}>
              {[
                { label: 'Questions', value: questions.length },
                { label: 'Time Limit', value: formatTime(totalTime) },
                { label: 'Pass Score', value: `${quiz.passingScore}%` },
                { label: 'Max Points', value: questions.reduce((s, q) => s + q.points, 0) },
              ].map((s, i) => (
                <div key={i} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 16px' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>{s.value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: 'rgba(255,107,53,0.1)', border: '1px solid rgba(255,107,53,0.3)', borderRadius: 8, padding: '12px 16px', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}>
              <AlertTriangle size={16} color="var(--neon-orange)" />
              <span style={{ fontSize: '0.82rem', color: 'var(--neon-orange)' }}>
                Timer starts immediately. You cannot pause once begun.
              </span>
            </div>

            <button className="btn btn-primary" onClick={startQuiz} style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '0.95rem' }}>
              <Zap size={18} fill="currentColor" />
              Start Quiz Now
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{
        background: 'rgba(5,8,16,0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        padding: '12px 24px',
        position: 'sticky', top: 64, zIndex: 50,
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 20 }}>
          {/* Timer */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 100 }}>
            <Clock size={16} color={timerColor} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 700, color: timerColor }}>
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Progress bar */}
          <div style={{ flex: 1 }}>
            <div style={{ background: 'var(--bg-secondary)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${timePercent}%`, background: timerColor, transition: 'width 1s linear, background 0.3s' }} />
            </div>
          </div>

          {/* Question counter */}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)', minWidth: 80, textAlign: 'right' }}>
            {answeredCount}/{questions.length} answered
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 720 }}>
          {/* Question dots */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 32, flexWrap: 'wrap' }}>
            {questions.map((q, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                style={{
                  width: 32, height: 32, borderRadius: 6,
                  border: '1px solid',
                  borderColor: i === currentIdx ? 'var(--neon-cyan)' : answers[q.id] ? 'var(--neon-green)' : 'var(--border)',
                  background: i === currentIdx ? 'rgba(0,245,255,0.15)' : answers[q.id] ? 'rgba(0,255,136,0.1)' : 'var(--bg-secondary)',
                  color: i === currentIdx ? 'var(--neon-cyan)' : answers[q.id] ? 'var(--neon-green)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600,
                  cursor: 'pointer', transition: 'var(--transition)',
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* Question card */}
          <div key={currentIdx} style={{ animation: 'fadeIn 0.3s ease' }}>
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--border-glow)',
              borderRadius: 16, padding: '36px', marginBottom: 20,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--neon-cyan)', background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 4, padding: '3px 10px' }}>
                  +{question.points} pts
                </span>
              </div>

              <h2 style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.6, marginBottom: 32, color: 'var(--text-primary)' }}>
                {question.text}
              </h2>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {question.options?.map((opt, oi) => {
                  const selected = answers[question.id] === opt
                  return (
                    <button
                      key={oi}
                      onClick={() => setAnswers(prev => ({ ...prev, [question.id]: opt }))}
                      style={{
                        background: selected ? 'rgba(0,245,255,0.12)' : 'var(--bg-secondary)',
                        border: `1px solid ${selected ? 'var(--neon-cyan)' : 'var(--border)'}`,
                        borderRadius: 10, padding: '14px 20px',
                        color: selected ? 'var(--neon-cyan)' : 'var(--text-primary)',
                        textAlign: 'left', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: 14,
                        transition: 'var(--transition)', fontSize: '0.95rem',
                        boxShadow: selected ? 'var(--glow-cyan)' : 'none',
                      }}
                    >
                      <div style={{
                        width: 28, height: 28, minWidth: 28,
                        borderRadius: '50%',
                        border: `2px solid ${selected ? 'var(--neon-cyan)' : 'var(--border)'}`,
                        background: selected ? 'var(--neon-cyan)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700,
                        color: selected ? 'var(--bg-primary)' : 'var(--text-muted)',
                        transition: 'var(--transition)',
                      }}>
                        {['A', 'B', 'C', 'D'][oi] || oi + 1}
                      </div>
                      {opt}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button className="btn btn-ghost" onClick={() => setCurrentIdx(i => Math.max(0, i - 1))} disabled={currentIdx === 0}>
                <ChevronLeft size={16} /> Previous
              </button>

              {currentIdx < questions.length - 1 ? (
                <button className="btn btn-outline" onClick={() => setCurrentIdx(i => i + 1)}>
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => handleSubmit(false)}
                  disabled={submitting}
                  style={{ padding: '12px 28px' }}
                >
                  <Send size={16} />
                  {submitting ? 'Submitting...' : `Submit Quiz (${answeredCount}/${questions.length})`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
