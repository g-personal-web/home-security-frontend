import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import useDevices from '../hooks/useDevices'
import useAuth from '../hooks/useAuth'
import DeviceCard from '../components/DeviceCard'
import DeviceForm from '../components/DeviceForm'
import DeviceDetailModal from '../components/DeviceDetailModal'
import LoadingSpinner from '../components/LoadingSpinner'
import Button from '../components/Button'

export default function Devices() {
  const { devices, loading, error, fetchDevices, createDevice, updateDevice, deleteDevice, clearError } = useDevices()
  const { isAuthenticated, token } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [editingDevice, setEditingDevice] = useState(null)
  const [singleView, setSingleView] = useState(false)
  const [selectedDeviceId, setSelectedDeviceId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (isAuthenticated && token) {
      console.log('Auth confirmed, fetching devices')
      fetchDevices()
    } else {
      console.log('Not authenticated yet, token:', token ? 'exists' : 'missing')
    }
  }, [isAuthenticated, token])

  const handleAddDevice = async (formData) => {
    try {
      await createDevice(formData)
      setShowForm(false)
      setEditingDevice(null)
    } catch (err) {
      console.error('Failed to create device:', err)
    }
  }

  const handleUpdateDevice = async (formData) => {
    try {
      await updateDevice(editingDevice.id, formData)
      setEditingDevice(null)
      setShowForm(false)
    } catch (err) {
      console.error('Failed to update device:', err)
    }
  }

  const handleDeleteDevice = async (id) => {
    if (confirm('Are you sure you want to delete this device?')) {
      try {
        await deleteDevice(id)
      } catch (err) {
        console.error('Failed to delete device:', err)
      }
    }
  }

  const handleEditDevice = (device) => {
    setEditingDevice(device)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingDevice(null)
  }

  if (loading && devices.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" text="Loading devices..." />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Devices</h1>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto">
          <label className="flex items-center gap-2 text-sm whitespace-nowrap">
            <input type="checkbox" checked={singleView} onChange={e => { setSingleView(e.target.checked); if(!e.target.checked) setSelectedDeviceId(null) }} />
            <span>Single view</span>
          </label>
          {singleView && (
            <select className="border rounded px-2 py-2 text-sm flex-1 sm:flex-none" value={selectedDeviceId || ''} onChange={e => { setSelectedDeviceId(e.target.value); setModalOpen(!!e.target.value) }}>
              <option value="">Select device...</option>
              {devices.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          )}
          <Button
            onClick={() => setShowForm(!showForm)}
            variant="primary"
            className="w-full sm:w-auto"
          >
            <Plus className="w-5 h-5" />
            {editingDevice ? 'Cancel' : 'Add Device'}
          </Button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {editingDevice ? 'Edit Device' : 'Register New Device'}
            </h2>
            <button
              onClick={handleCloseForm}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <DeviceForm
            device={editingDevice}
            onSubmit={editingDevice ? handleUpdateDevice : handleAddDevice}
          />
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={clearError}
            className="text-red-700 hover:text-red-900 font-medium"
          >
            Dismiss
          </button>
        </div>
      )}

      {devices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map(device => (
            <DeviceCard
              key={device.id}
              device={device}
              onEdit={handleEditDevice}
              onDelete={handleDeleteDevice}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500 mb-4 text-lg">No devices registered yet</p>
          <Button
            onClick={() => setShowForm(true)}
            variant="primary"
          >
            Register First Device
          </Button>
        </div>
      )}
    </div>
  )
}
