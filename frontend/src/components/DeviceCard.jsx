import React from 'react';
import { CheckCircle, AlertCircle, Wifi, WifiOff, Trash2, Edit2 } from 'lucide-react';

export default function DeviceCard({ device, onStatusUpdate, onEdit, onDelete }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'ONLINE':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'OFFLINE':
        return 'text-gray-600 bg-gray-50 border-gray-200'
      case 'ERROR':
        return 'text-red-600 bg-red-50 border-red-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ONLINE':
        return <Wifi className="w-5 h-5" />
      case 'OFFLINE':
        return <WifiOff className="w-5 h-5" />
      case 'ERROR':
        return <AlertCircle className="w-5 h-5" />
      default:
        return <CheckCircle className="w-5 h-5" />
    }
  }

  const getTypeIcon = (type) => {
    const icons = {
      MOTION_SENSOR: '📍',
      DOOR_SENSOR: '🚪',
      WINDOW_SENSOR: '🪟',
      CAMERA: '📷',
      SMART_LOCK: '🔐',
      SMOKE_DETECTOR: '💨',
      CO_DETECTOR: '⚠️',
      WATER_LEAK_SENSOR: '💧',
    };
    return icons[type] || '🔌';
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm hover:shadow-lg transform transition-all duration-200 ease-out hover:scale-[1.02] group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex-none w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl">
            {getTypeIcon(device.type)}
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg truncate">{device.name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{device.type?.replace(/_/g, ' ')}</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border font-medium text-sm ${getStatusColor(device.status)} ring-1 ring-inset`}>
          <span className="flex items-center justify-center">{getStatusIcon(device.status)}</span>
          <span className="uppercase text-xs tracking-wider">{device.status || 'Unknown'}</span>
        </div>
      </div>

      {/* aligned fields: label/value grid */}
      <div className="grid grid-cols-1 gap-2 text-sm text-gray-600 mb-4 md:grid-cols-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-28 text-gray-500 flex-shrink-0">Room</div>
          <div className="text-gray-900 font-medium truncate whitespace-nowrap">{device.room || '—'}</div>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-28 text-gray-500 flex-shrink-0">Location</div>
          <div className="text-gray-900 font-medium truncate whitespace-nowrap">{device.location || '—'}</div>
        </div>
        <div className="flex gap-2 items-center col-span-1 md:col-span-2">
          <div className="w-28 text-gray-500">Description</div>
          <div className="text-gray-700 text-xs">{device.description || '—'}</div>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-28 text-gray-500 flex-shrink-0">Last Seen</div>
          <div className="text-gray-900 truncate whitespace-nowrap">{device.lastSeen ? new Date(device.lastSeen).toLocaleString() : '—'}</div>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-28 text-gray-500 flex-shrink-0">MQTT Topic</div>
          <div className="text-gray-900 truncate whitespace-nowrap">{device.mqttTopic || '—'}</div>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-gray-100">
        {onEdit && (
          <button
            onClick={() => onEdit(device)}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-2 rounded transition-transform duration-150 ease-in-out hover:scale-[1.02] font-medium text-sm"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(device.id)}
            className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-700 hover:bg-red-100 px-3 py-2 rounded transition-transform duration-150 ease-in-out hover:scale-[1.02] font-medium text-sm"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
