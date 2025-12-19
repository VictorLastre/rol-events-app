import EventList from '../components/events/EventList'
import CreateEvent from '../components/events/CreateEvent'

function Events() {
  return (
    <div>
      <h1>Eventos</h1>

      {/* 👇 ESTO ES CLAVE */}
      <CreateEvent />

      <EventList />
    </div>
  )
}

export default Events
