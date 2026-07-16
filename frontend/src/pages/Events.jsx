import { useEffect, useState } from 'react'
import { Filter } from 'lucide-react'
import { eventAPI } from '../api'
import EventCard from '../components/EventCard'
import LoadingSpinner from '../components/LoadingSpinner'
import Pagination from '../components/Pagination'
import Button from '../components/Button'

export default function Events() {
  const itemsPerPage = 10
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [severityFilter, setSeverityFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    loadEvents()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [events, severityFilter])

  const loadEvents = async () => {
    try {
      const response = await eventAPI.getAll()
      setEvents(response.data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
      setLoading(false)
    } catch (err) {
      setError('Failed to load events')
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = events

    if (severityFilter !== 'ALL') {
      filtered = filtered.filter(e => e.severity === severityFilter)
    }

    setFilteredEvents(filtered)
  }

  const handleAcknowledge = async (eventId) => {
    try {
      await eventAPI.acknowledge(eventId)
      loadEvents()
    } catch (err) {
      setError('Failed to acknowledge event')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" text="Loading events..." />
      </div>
    )
  }

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const displayedEvents = filteredEvents.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Security Events</h1>
        <Button onClick={loadEvents} variant="secondary">
          Refresh
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <Filter className="w-5 h-5 text-gray-600" />
        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 sm:flex-none"
        >
          <option value="ALL">All Severities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-medium">Dismiss</button>
        </div>
      )}

      {filteredEvents.length > 0 ? (
        <>
          <div className="space-y-3">
            {displayedEvents.map(event => (
              <div key={event.id} className="relative">
                <EventCard event={event} />
                {!event.acknowledged && (
                  <button
                    onClick={() => handleAcknowledge(event.id)}
                    className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition"
                  >
                    Acknowledge
                  </button>
                )}
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No events found</p>
        </div>
      )}
    </div>
  )
}
