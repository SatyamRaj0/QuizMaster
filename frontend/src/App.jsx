import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import QuizzesPage from './pages/QuizzesPage'
import QuizDetailPage from './pages/QuizDetailPage'
import PlayQuizPage from './pages/PlayQuizPage'
import ResultPage from './pages/ResultPage'
import DashboardPage from './pages/DashboardPage'
import LeaderboardPage from './pages/LeaderboardPage'
import CreateQuizPage from './pages/CreateQuizPage'

function PrivateRoute({ children }) {
  const { token } = useAuthStore()
  return token ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="quizzes" element={<QuizzesPage />} />
        <Route path="quizzes/:id" element={<QuizDetailPage />} />
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="play/:id" element={<PrivateRoute><PlayQuizPage /></PrivateRoute>} />
        <Route path="result/:attemptId" element={<PrivateRoute><ResultPage /></PrivateRoute>} />
        <Route path="dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
        <Route path="create" element={<PrivateRoute><CreateQuizPage /></PrivateRoute>} />
      </Route>
    </Routes>
  )
}
