import { useContext } from 'react'
import { EventsContext } from '../context/EventsContext'
import { AuthContext } from '../context/AuthContext'
import EventCard from '../components/events/EventCard'

function EventsPage() {
  const { events, tables } = useContext(EventsContext)
  const { user } = useContext(AuthContext)

  const today = new Date()

  // separar eventos futuros y pasados
  const upcomingEvents = events.filter(e => new Date(e.fecha) >= today)
  const pastEvents = events.filter(e => new Date(e.fecha) < today)

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Próximos Eventos</h1>
      {upcomingEvents.length === 0 && <p>No hay eventos próximos</p>}
      {upcomingEvents.map(event => (
        <EventCard key={event.id} event={event} />
      ))}

      <h1 className="text-2xl font-bold mt-8 mb-4">Eventos Pasados</h1>
      {pastEvents.length === 0 && <p>No hay eventos pasados</p>}
      {pastEvents.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default EventsPage
