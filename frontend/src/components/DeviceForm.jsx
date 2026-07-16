import { useState } from 'react'
import { AlertCircle } from 'lucide-react'

export default function DeviceForm({ onSubmit, device = null }) {
  const [formData, setFormData] = useState(device || {
    name: '',
    type: 'MOTION_SENSOR',
    room: '',
    location: '',
    description: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name?.trim()) newErrors.name = 'Device name is required'
    if (!formData.room?.trim()) newErrors.room = 'Room is required'
    if (!formData.location?.trim()) newErrors.location = 'Location is required'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      await onSubmit(formData)
    } catch (err) {
      setErrors({ submit: err.message || 'Failed to save device' })
    } finally {
      setLoading(false)
    }
  }

  const deviceTypes = [
    'MOTION_SENSOR',
    'DOOR_SENSOR',
    'WINDOW_SENSOR',
    'CAMERA',
    'SMART_LOCK',
    'SMOKE_DETECTOR',
    'CO_DETECTOR',
    'WATER_LEAK_SENSOR'
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.submit && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          {errors.submit}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Device Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
            errors.name ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
          placeholder="e.g., Front Door Sensor"
        />
        {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Device Type *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {deviceTypes.map(type => (
              <option key={type} value={type}>{type.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Room *</label>
          <input
            type="text"
            name="room"
            value={formData.room}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
              errors.room ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="e.g., Living Room"
          />
          {errors.room && <p className="text-red-600 text-xs mt-1">{errors.room}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 ${
            errors.location ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
          placeholder="e.g., Right side of door frame"
        />
        {errors.location && <p className="text-red-600 text-xs mt-1">{errors.location}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Optional: Additional details about this device"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {loading ? 'Saving...' : (device ? 'Update Device' : 'Register Device')}
        </button>
      </div>
    </form>
  )
}
