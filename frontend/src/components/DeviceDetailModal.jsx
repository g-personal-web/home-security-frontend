import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import DeviceCard from './DeviceCard'
import EventCard from './EventCard'
import { eventAPI } from '../api'

export default function DeviceDetailModal({ device, onClose }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!device) return
    setLoading(true)
    eventAPI.getByDevice(device.id)
      .then(res => setEvents(res.data || []))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false))

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [device])

  if (!device) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close device details"
      />
      <div className="relative w-full max-w-4xl mx-4 lg:mx-0 bg-white rounded-lg shadow-xl transform transition-all duration-300 scale-100">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Device Details — {device.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <DeviceCard device={device} />
          <div>
            <h4 className="text-md font-semibold mb-2">Recent Events</h4>
            {loading && <p className="text-sm text-gray-500">Loading events...</p>}
            {!loading && events.length === 0 && <p className="text-sm text-gray-500">No recent events</p>}
            <div className="space-y-3">
              {events.map(ev => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
