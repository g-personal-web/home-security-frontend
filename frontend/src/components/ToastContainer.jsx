import React, { useState, useCallback } from 'react'
import Toast from './Toast'

let toastId = 0

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  window.showToast = useCallback((message, type = 'info', duration = 5000) => {
    const id = toastId++
    setToasts(prev => [...prev, { id, message, type, duration }])
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
      {toasts.map(toast => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast
            id={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            onClose={() => removeToast(toast.id)}
          />
        </div>
      ))}
    </div>
  )
}
