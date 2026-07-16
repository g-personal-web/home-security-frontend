import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    // Debug: log whether a token is present for the outgoing request (do not log raw token value)
    try {
      // show which route is being requested and whether a token is present
      // eslint-disable-next-line no-console
      console.debug(`[api] request ${config.method?.toUpperCase() || 'GET'} ${config.url} - token present: ${!!token}`)
    } catch (e) {
      // ignore logging errors
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    } else {
      // ensure header not left over from previous config
      delete config.headers.Authorization
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle 401 responses (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Device API
export const deviceAPI = {
  getAll: () => api.get('/devices'),
  getById: (id) => api.get(`/devices/${id}`),
  create: (device) => api.post('/devices', device),
  update: (id, device) => api.put(`/devices/${id}`, device),
  delete: (id) => api.delete(`/devices/${id}`),
  getByRoom: (room) => api.get(`/devices/room/${room}`),
  getByType: (type) => api.get(`/devices/type/${type}`),
  updateStatus: (id, status) => api.put(`/devices/${id}/status/${status}`)
}

// Event API
export const eventAPI = {
  getAll: () => api.get('/events'),
  create: (event) => api.post('/events', event),
  getRecent: (hours) => api.get(`/events/recent/${hours}`),
  getByDevice: (deviceId) => api.get(`/events/device/${deviceId}`),
  getUnacknowledged: () => api.get('/events/unacknowledged'),
  acknowledge: (id) => api.put(`/events/${id}/acknowledge`),
  getBySeverity: (severity) => api.get(`/events/severity/${severity}`)
}

export default api
