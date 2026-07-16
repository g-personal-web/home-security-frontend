import React, { useState } from 'react'
import { AlertCircle, Clock, MapPin } from 'lucide-react'

export default function EventCard({ event }) {
  const [showRaw, setShowRaw] = useState(false)
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'HIGH':
        return 'bg-red-50 border-red-200'
      case 'MEDIUM':
        return 'bg-yellow-50 border-yellow-200'
      default:
        return 'bg-blue-50 border-blue-200'
    }
  }

  const getSeverityBadgeColor = (severity) => {
    switch (severity) {
      case 'HIGH':
        return 'bg-red-600 text-white'
      case 'MEDIUM':
        return 'bg-yellow-500 text-black'
      default:
        return 'bg-blue-600 text-white'
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  const renderPayload = (desc) => {
    if (!desc) return null
    try {
      const obj = JSON.parse(desc)
      // Nice display for known keys
      return (
        <div className="text-sm text-gray-600 mb-2">
          {Object.entries(obj).map(([k, v]) => {
            if (k === 'leak') {
              return (
                <div key={k} className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 w-24">Leak</span>
                  <span className={v ? 'text-red-600 font-semibold' : 'text-green-600'}>{v ? 'Detected' : 'No leak'}</span>
                </div>
              )
            }
            if (k === 'motion') {
              return (
                <div key={k} className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 w-24">Motion</span>
                  <span className={v ? 'text-orange-600 font-semibold' : 'text-gray-500'}>{v ? 'Detected' : 'None'}</span>
                </div>
              )
            }
            if (k === 'timestamp') {
              return (
                <div key={k} className="flex items-center gap-2">
                  <span className="font-medium text-gray-700 w-24">Time</span>
                  <span className="text-gray-500">{new Date(v).toLocaleString()}</span>
                </div>
              )
            }
            return (
              <div key={k} className="flex items-center gap-2">
                <span className="font-medium text-gray-700 w-24">{k}:</span>
                <span className="text-gray-500">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
              </div>
            )
          })}
        </div>
      )
    } catch (e) {
      // if not JSON, just show raw description
      console.debug('Event description not JSON:', e)
      return <p className="text-sm text-gray-500 mb-2">{desc}</p>
    }
  }

  const getDisplayTimestamp = () => {
    if (!event.description) return event.timestamp
    try {
      const obj = JSON.parse(event.description)
      return obj.timestamp || event.timestamp
    } catch (e) {
      return event.timestamp
    }
  }

  return (
    <div className={`border rounded-lg p-4 ${getSeverityColor(event.severity)} transition-transform duration-150 ease-out hover:scale-[1.01] hover:shadow-sm`}> 
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-9 h-9 rounded-md flex items-center justify-center ${getSeverityBadgeColor(event.severity)}`}>
              <AlertCircle className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 truncate">{event.deviceName}</h3>
              <div className="mt-0.5 text-xs text-gray-500">{event.eventType}</div>
            </div>
            <span className="ml-3 inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-white/60 text-gray-700">{event.severity}</span>
          </div>

          <div className="mb-2">
            {event.description && !showRaw && renderPayload(event.description)}
            {event.description && showRaw && (
              <pre className="text-xs bg-gray-50 p-2 rounded text-gray-700 overflow-auto">{event.description}</pre>
            )}
            {event.description && (
              <button
                onClick={() => setShowRaw(s => !s)}
                className="text-xs text-blue-600 hover:underline mt-1"
              >
                {showRaw ? 'Show parsed' : 'Show raw'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {formatTime(getDisplayTimestamp())}
            </div>
            {event.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>
            )}
          </div>
        </div>

        {!event.acknowledged && (
          <div className="ml-4 flex items-start">
            <span className="inline-block w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          </div>
        )}
      </div>
    </div>
  )
}
