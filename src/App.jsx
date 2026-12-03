import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import NewTest from './pages/NewTest'
import TestHistory from './pages/TestHistory'
import TestResult from './pages/TestResult'
import HistoryLog from './pages/HistoryLog'
import Reports from './pages/Reports'
import Rubric from './pages/Rubric'
import Settings from './pages/Settings'
import LiveScreen from './pages/LiveScreen'
import DemoAssessment from './pages/DemoAssessment'

function PublicRoute({ children }) {
  const { session, isDemo, isLoading } = useAuth()
  if (isLoading) return null
  if (session) {
    return <Navigate to={isDemo ? '/demo' : '/dashboard'} replace />
  }
  return children
}

function Protected({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  )
}

function TeacherOnly({ children }) {
  const { isDemo } = useAuth()
  if (isDemo) return <Navigate to="/demo" replace />
  return <Protected>{children}</Protected>
}

function RoleHomeRedirect() {
  const { isDemo } = useAuth()
  return <Navigate to={isDemo ? '/demo' : '/dashboard'} replace />
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />

      {/* Demo Assessment studio for Kemenag / Guest evaluators */}
      <Route path="/demo" element={<Protected><DemoAssessment /></Protected>} />

      {/* Teacher-only protected routes */}
      <Route path="/dashboard"             element={<TeacherOnly><Dashboard /></TeacherOnly>} />
      <Route path="/test/new"              element={<TeacherOnly><NewTest /></TeacherOnly>} />
      <Route path="/students"              element={<TeacherOnly><Students /></TeacherOnly>} />
      <Route path="/students/:id/history"  element={<TeacherOnly><TestHistory /></TeacherOnly>} />
      <Route path="/test/result/:id"       element={<TeacherOnly><TestResult /></TeacherOnly>} />
      <Route path="/history"               element={<TeacherOnly><HistoryLog /></TeacherOnly>} />
      <Route path="/reports"               element={<TeacherOnly><Reports /></TeacherOnly>} />
      <Route path="/settings"              element={<TeacherOnly><Settings /></TeacherOnly>} />

      {/* Accessible by both teachers and demo users */}
      <Route path="/rubric"                element={<Protected><Rubric /></Protected>} />

      {/* Standalone Student Live Screen */}
      <Route path="/live"                  element={<LiveScreen />} />

      {/* Default */}
      <Route path="/"  element={<RoleHomeRedirect />} />
      <Route path="*"  element={<RoleHomeRedirect />} />
    </Routes>
  )
}

