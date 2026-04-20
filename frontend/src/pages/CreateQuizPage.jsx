import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { quizApi } from '../api'
import toast from 'react-hot-toast'
import { Plus, Trash2, Save, ChevronDown, ChevronUp, Zap } from 'lucide-react'

const CATEGORIES = ['SCIENCE', 'TECHNOLOGY', 'MATHEMATICS', 'HISTORY', 'GEOGRAPHY', 'LITERATURE', 'SPORTS', 'MUSIC', 'MOVIES', 'GENERAL']
const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD', 'EXPERT']

const newQuestion = () => ({
  _id: Math.random().toString(36).slice(2),
  text: '',
  type: 'MULTIPLE_CHOICE',
  options: ['', '', '', ''],
  correctAnswer: '',
  explanation: '',
  points: 10,
  orderIndex: 0,
})

export default function CreateQuizPage() {
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [expandedQ, setExpandedQ] = useState(0)
  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    category: 'GENERAL',
    difficulty: 'MEDIUM',
    timeLimitSeconds: 300,
    passingScore: 70,
    questions: [newQuestion()],
  })

  const setQuizField = (field, val) => setQuiz(q => ({ ...q, [field]: val }))

  const setQuestion = (idx, field, val) => setQuiz(q => {
    const questions = [...q.questions]
    questions[idx] = { ...questions[idx], [field]: val }
    return { ...q, questions }
  })

  const setOption = (qIdx, oIdx, val) => setQuiz(q => {
    const questions = [...q.questions]
    const opts = [...questions[qIdx].options]
    opts[oIdx] = val
    questions[qIdx] = { ...questions[qIdx], options: opts }
    return { ...q, questions }
  })

  const addQuestion = () => {
    const q = newQuestion()
    setQuiz(prev => ({ ...prev, questions: [...prev.questions, { ...q, orderIndex: prev.questions.length }] }))
    setExpandedQ(quiz.questions.length)
  }

  const removeQuestion = (idx) => {
    if (quiz.questions.length <= 1) { toast.error('Must have at least 1 question'); return }
    setQuiz(q => ({ ...q, questions: q.questions.filter((_, i) => i !== idx).map((q, i) => ({ ...q, orderIndex: i })) }))
    setExpandedQ(Math.max(0, expandedQ - 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Validate
    if (!quiz.title.trim()) { toast.error('Quiz title is required'); return }
    for (let i = 0; i < quiz.questions.length; i++) {
      const q = quiz.questions[i]
      if (!q.text.trim()) { toast.error(`Question ${i + 1}: text is required`); return }
      if (!q.correctAnswer.trim()) { toast.error(`Question ${i + 1}: correct answer is required`); return }
      if (q.type === 'MULTIPLE_CHOICE') {
        const filledOpts = q.options.filter(o => o.trim())
        if (filledOpts.length < 2) { toast.error(`Question ${i + 1}: at least 2 options needed`); return }
        if (!filledOpts.includes(q.correctAnswer.trim())) { toast.error(`Question ${i + 1}: correct answer must match one of the options`); return }
      }
    }

    setSaving(true)
    try {
      const payload = {
        ...quiz,
        timeLimitSeconds: parseInt(quiz.timeLimitSeconds),
        passingScore: parseInt(quiz.passingScore),
        questions: quiz.questions.map((q, i) => ({
          text: q.text,
          type: q.type,
          options: q.type === 'MULTIPLE_CHOICE' ? q.options.filter(o => o.trim()) : ['True', 'False'],
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          points: parseInt(q.points) || 10,
          orderIndex: i,
        })),
      }
      const { data } = await quizApi.create(payload)
      toast.success('Quiz created successfully!')
      navigate(`/quizzes/${data.id}`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create quiz')
    } finally {
      setSaving(false)
    }
  }

  const labelStyle = { display: 'block', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 8, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }
  const selectStyle = { ...Object.fromEntries([['background','var(--bg-secondary)'],['border','1px solid var(--border)'],['borderRadius','8px'],['color','var(--text-primary)'],['fontFamily','var(--font-body)'],['fontSize','0.95rem'],['padding','12px 16px'],['width','100%'],['outline','none'],['cursor','pointer']]) }

  return (
    <div className="container" style={{ padding: '40px 24px', maxWidth: 820 }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 8 }}>
          CREATE <span className="glow-text-cyan">QUIZ</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Build a quiz and share your knowledge</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Quiz meta */}
        <div className="card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: 20 }}>QUIZ DETAILS</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label style={labelStyle}>Title *</label>
              <input className="input" placeholder="e.g. Ultimate Space Science Quiz" value={quiz.title} onChange={e => setQuizField('title', e.target.value)} required />
            </div>
            <div>
              <label style={labelStyle}>Description</label>
              <textarea className="input" placeholder="What will players learn or be tested on?" value={quiz.description} onChange={e => setQuizField('description', e.target.value)} rows={3} style={{ resize: 'vertical' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Category</label>
                <select style={selectStyle} value={quiz.category} onChange={e => setQuizField('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Difficulty</label>
                <select style={selectStyle} value={quiz.difficulty} onChange={e => setQuizField('difficulty', e.target.value)}>
                  {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Time Limit (seconds)</label>
                <input className="input" type="number" min={30} max={3600} value={quiz.timeLimitSeconds} onChange={e => setQuizField('timeLimitSeconds', e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Passing Score (%)</label>
                <input className="input" type="number" min={0} max={100} value={quiz.passingScore} onChange={e => setQuizField('passingScore', e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', letterSpacing: '0.08em', color: 'var(--text-secondary)' }}>
              QUESTIONS ({quiz.questions.length})
            </h2>
            <button type="button" className="btn btn-outline" onClick={addQuestion} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
              <Plus size={14} /> Add Question
            </button>
          </div>

          {quiz.questions.map((q, qi) => (
            <div key={q._id} style={{ background: 'var(--bg-card)', border: `1px solid ${expandedQ === qi ? 'var(--border-glow)' : 'var(--border)'}`, borderRadius: 12, overflow: 'hidden' }}>
              {/* Question header */}
              <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => setExpandedQ(expandedQ === qi ? null : qi)}>
                <div style={{ width: 28, height: 28, background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 700 }}>
                  {qi + 1}
                </div>
                <span style={{ flex: 1, fontSize: '0.9rem', color: q.text ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {q.text || `Question ${qi + 1} (click to edit)`}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--neon-cyan)' }}>{q.points}pts</span>
                <button type="button" onClick={e => { e.stopPropagation(); removeQuestion(qi) }} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 4 }}>
                  <Trash2 size={15} />
                </button>
                {expandedQ === qi ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
              </div>

              {expandedQ === qi && (
                <div style={{ padding: '0 20px 20px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 20 }}>
                  <div>
                    <label style={labelStyle}>Question Text *</label>
                    <textarea className="input" placeholder="What is your question?" value={q.text} onChange={e => setQuestion(qi, 'text', e.target.value)} rows={2} style={{ resize: 'vertical' }} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label style={labelStyle}>Question Type</label>
                      <select style={selectStyle} value={q.type} onChange={e => setQuestion(qi, 'type', e.target.value)}>
                        <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                        <option value="TRUE_FALSE">True / False</option>
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Points</label>
                      <input className="input" type="number" min={1} max={100} value={q.points} onChange={e => setQuestion(qi, 'points', e.target.value)} />
                    </div>
                  </div>

                  {q.type === 'MULTIPLE_CHOICE' && (
                    <div>
                      <label style={labelStyle}>Options (fill at least 2)</label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {q.options.map((opt, oi) => (
                          <div key={oi} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                            <div style={{ width: 28, height: 28, minWidth: 28, background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              {['A','B','C','D'][oi]}
                            </div>
                            <input className="input" placeholder={`Option ${['A','B','C','D'][oi]}`} value={opt} onChange={e => setOption(qi, oi, e.target.value)} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label style={labelStyle}>Correct Answer *</label>
                    {q.type === 'TRUE_FALSE' ? (
                      <select style={selectStyle} value={q.correctAnswer} onChange={e => setQuestion(qi, 'correctAnswer', e.target.value)}>
                        <option value="">Select…</option>
                        <option value="True">True</option>
                        <option value="False">False</option>
                      </select>
                    ) : (
                      <input className="input" placeholder="Must exactly match one of the options above" value={q.correctAnswer} onChange={e => setQuestion(qi, 'correctAnswer', e.target.value)} />
                    )}
                  </div>

                  <div>
                    <label style={labelStyle}>Explanation (optional)</label>
                    <textarea className="input" placeholder="Explain why this is correct..." value={q.explanation} onChange={e => setQuestion(qi, 'explanation', e.target.value)} rows={2} style={{ resize: 'vertical' }} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/quizzes')}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving} style={{ padding: '12px 32px' }}>
            <Save size={16} />
            {saving ? 'Creating...' : 'Create Quiz'}
          </button>
        </div>
      </form>
    </div>
  )
}
