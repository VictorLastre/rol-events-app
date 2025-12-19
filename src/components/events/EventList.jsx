import { useContext } from 'react'
import { EventsContext } from '../../context/EventsContext'
import EventCard from './EventCard'

function EventList() {
  const { events } = useContext(EventsContext)

  if (!events || events.length === 0) {
    return <p>No hay eventos creados</p>
  }

  return (
    <div>
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default EventList
