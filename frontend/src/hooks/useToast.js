export function useToast() {
  const showToast = (message, type = 'info', duration = 5000) => {
    if (window.showToast) {
      window.showToast(message, type, duration)
    }
  }

  return {
    success: (message, duration) => showToast(message, 'success', duration),
    error: (message, duration) => showToast(message, 'error', duration),
    info: (message, duration) => showToast(message, 'info', duration),
    warning: (message, duration) => showToast(message, 'warning', duration)
  }
}
