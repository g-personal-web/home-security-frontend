import { useEffect, useState } from 'react'
import { Shield, AlertTriangle, Wifi, TrendingUp } from 'lucide-react'
import { deviceAPI, eventAPI } from '../api'
import EventCard from '../components/EventCard'
import LoadingSpinner from '../components/LoadingSpinner'
import { useToast } from '../hooks/useToast'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalDevices: 0,
    onlineDevices: 0,
    recentEvents: 0,
    unacknowledgedAlerts: 0
  })
  const [recentEvents, setRecentEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
    const interval = setInterval(loadDashboardData, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const loadDashboardData = async () => {
    try {
      const [devicesRes, eventsRes, unacknowledgedRes] = await Promise.all([
        deviceAPI.getAll(),
        eventAPI.getRecent(24),
        eventAPI.getUnacknowledged()
      ])

      const devices = devicesRes.data
      const events = eventsRes.data

      setStats({
        totalDevices: devices.length,
        onlineDevices: devices.filter(d => d.status === 'ONLINE').length,
        recentEvents: events.length,
        unacknowledgedAlerts: unacknowledgedRes.data.length
      })

      setRecentEvents(events.slice(0, 10))
      setLoading(false)
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      setLoading(false)
    }
  }

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Shield} label="Total Devices" value={stats.totalDevices} color="text-blue-600" />
        <StatCard icon={Wifi} label="Online Devices" value={stats.onlineDevices} color="text-green-600" />
        <StatCard icon={TrendingUp} label="Recent Events (24h)" value={stats.recentEvents} color="text-purple-600" />
        <StatCard icon={AlertTriangle} label="Unacknowledged" value={stats.unacknowledgedAlerts} color="text-red-600" />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 md:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Events</h2>
        {recentEvents.length > 0 ? (
          <div className="space-y-3">
            {recentEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No events in the last 24 hours</p>
        )}
      </div>
    </div>
  )
}
