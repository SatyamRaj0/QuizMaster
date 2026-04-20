import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { quizApi } from '../api'
import { Clock, Users, Target, Search, Filter, ChevronRight } from 'lucide-react'

const CATEGORIES = ['ALL', 'SCIENCE', 'TECHNOLOGY', 'MATHEMATICS', 'HISTORY', 'GEOGRAPHY', 'LITERATURE', 'SPORTS', 'MUSIC', 'MOVIES', 'GENERAL']
const DIFFICULTIES = ['ALL', 'EASY', 'MEDIUM', 'HARD', 'EXPERT']

const diffClass = (d) => {
  const m = { EASY: 'easy', MEDIUM: 'medium', HARD: 'hard', EXPERT: 'expert' }
  return `badge badge-${m[d] || 'medium'}`
}

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'ALL')
  const [activeDiff, setActiveDiff] = useState('ALL')

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActiveCategory(cat)
  }, [searchParams])

  useEffect(() => {
    fetchQuizzes()
  }, [activeCategory])

  const fetchQuizzes = async () => {
    setLoading(true)
    try {
      const params = {}
      if (activeCategory !== 'ALL') params.category = activeCategory
      const { data } = await quizApi.getAll(params)
      setQuizzes(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!search.trim()) { fetchQuizzes(); return }
    setLoading(true)
    try {
      const { data } = await quizApi.getAll({ search })
      setQuizzes(data)
    } catch (e) {} finally { setLoading(false) }
  }

  const filtered = activeDiff === 'ALL' ? quizzes : quizzes.filter(q => q.difficulty === activeDiff)

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: 8 }}>
          QUIZ <span className="glow-text-cyan">LIBRARY</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Find and conquer your next challenge</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            placeholder="Search quizzes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 42 }}
          />
        </div>
        <button className="btn btn-outline" type="submit">
          <Search size={16} />
          Search
        </button>
      </form>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => { setActiveCategory(cat); setSearch('') }}
            style={{
              padding: '6px 14px', borderRadius: 6, border: '1px solid',
              fontSize: '0.75rem', fontFamily: 'var(--font-mono)', cursor: 'pointer',
              transition: 'var(--transition)',
              borderColor: activeCategory === cat ? 'var(--neon-cyan)' : 'var(--border)',
              background: activeCategory === cat ? 'rgba(0,245,255,0.1)' : 'transparent',
              color: activeCategory === cat ? 'var(--neon-cyan)' : 'var(--text-muted)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Difficulty filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)' }}>
          <Filter size={12} /> DIFFICULTY:
        </span>
        {DIFFICULTIES.map(d => (
          <button
            key={d}
            onClick={() => setActiveDiff(d)}
            style={{
              padding: '4px 12px', borderRadius: 6, border: '1px solid',
              fontSize: '0.72rem', fontFamily: 'var(--font-mono)', cursor: 'pointer',
              transition: 'var(--transition)',
              borderColor: activeDiff === d ? 'var(--neon-purple)' : 'var(--border)',
              background: activeDiff === d ? 'rgba(180,79,255,0.1)' : 'transparent',
              color: activeDiff === d ? 'var(--neon-purple)' : 'var(--text-muted)',
            }}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Results */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>Loading quizzes...</div>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
          <p>No quizzes found. Try a different filter.</p>
        </div>
      ) : (
        <>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 20, fontFamily: 'var(--font-mono)' }}>
            {filtered.length} quiz{filtered.length !== 1 ? 'zes' : ''} found
          </div>
          <div className="grid-auto">
            {filtered.map(quiz => <QuizCard key={quiz.id} quiz={quiz} />)}
          </div>
        </>
      )}
    </div>
  )
}

function QuizCard({ quiz }) {
  const formatTime = (s) => s >= 60 ? `${Math.floor(s / 60)}m` : `${s}s`

  return (
    <Link to={`/quizzes/${quiz.id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: quiz.difficulty === 'EASY' ? 'var(--neon-green)' :
                      quiz.difficulty === 'MEDIUM' ? 'var(--neon-cyan)' :
                      quiz.difficulty === 'HARD' ? 'var(--neon-orange)' : 'var(--neon-pink)',
        }} />

        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <span className="badge badge-category">{quiz.category}</span>
          <span className={diffClass(quiz.difficulty)}>{quiz.difficulty}</span>
        </div>

        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.02em', marginBottom: 10, lineHeight: 1.4, color: 'var(--text-primary)' }}>
          {quiz.title}
        </h3>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, flex: 1, marginBottom: 20 }}>
          {quiz.description}
        </p>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Target size={13} />
              {quiz.questionCount} Q's
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Clock size={13} />
              {formatTime(quiz.timeLimitSeconds)}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <Users size={13} />
              {quiz.totalAttempts}
            </span>
          </div>
          <ChevronRight size={16} style={{ color: 'var(--neon-cyan)' }} />
        </div>
      </div>
    </Link>
  )
}
