import { useContext } from 'react'
import { EventsContext } from '../../context/EventsContext'
import { AuthContext } from '../../context/AuthContext'
import { usePermission } from '../../utils/usePermission'
import TableForm from '../tables/TableForm'
import TableList from '../tables/TableList'

function EventCard({ event }) {
  const { tables, addTable } = useContext(EventsContext)

  const eventTables = tables.filter(t => t.eventId === event.id)

  const { deleteEvent } = useContext(EventsContext)
  const { user } = useContext(AuthContext)
  const canDelete = usePermission(user?.role, 'canDeleteEvent')


  return (
    <div>
      <h3>{event.nombre}</h3>
      <p>{event.descripcion}</p>
      <p>📍 {event.lugar} | 📅 {event.fecha} | ⌚ {event.hora}</p>

      <TableForm eventId={event.id} onAddTable={addTable} />
      <TableList tables={eventTables} />
      {canDelete && (
        <button onClick={() => deleteEvent(event.id)}>
          Borrar evento
        </button>
    )}

    </div>
  )
}

export default EventCard
