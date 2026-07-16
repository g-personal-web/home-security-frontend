import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Shield, LogOut, Menu, X } from 'lucide-react'
import useAuth from './hooks/useAuth'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import ToastContainer from './components/ToastContainer'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Devices from './pages/Devices'
import Events from './pages/Events'
import './index.css'

function MainApp() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user, logout } = useAuth()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'devices', label: 'Devices', icon: '🔌' },
    { id: 'events', label: 'Events', icon: '⚠️' }
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Hidden on mobile, toggleable */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } hidden md:flex bg-gray-900 text-white flex-col transition-all duration-300 overflow-hidden`}
      >
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-400 flex-shrink-0" />
            <h1 className="text-xl font-bold">SecureHome</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                currentPage === item.id
                  ? 'bg-blue-600'
                  : 'hover:bg-gray-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="mb-4 pb-4 border-b border-gray-700">
            <p className="text-sm font-semibold truncate">{user?.email}</p>
            <p className="text-xs text-gray-400 mt-1 truncate">{user?.username}</p>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-red-600 transition text-sm font-medium"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>

        <div className="p-4 border-t border-gray-800 text-sm text-gray-400">
          <p>DIY Home Security</p>
          <p className="text-xs mt-1">v1.0.0</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto flex flex-col">
        {/* Mobile Header */}
        <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            <h1 className="font-bold text-gray-900">SecureHome</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'devices' && <Devices />}
            {currentPage === 'events' && <Events />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const initializeFromStorage = useAuth((state) => state.initializeFromStorage);
  
  useEffect(() => {
    console.log('App mounted, calling initializeFromStorage');
    initializeFromStorage();
  }, [initializeFromStorage]);
  
  return (
    <ErrorBoundary>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
