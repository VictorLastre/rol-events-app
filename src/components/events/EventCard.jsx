import { useContext } from 'react'
import { EventsContext } from '../../context/EventsContext'
import { AuthContext } from '../../context/AuthContext'
import TableList from '../tables/TableList'
import TableForm from '../tables/TableForm'
import { usePermission } from '../../utils/usePermission'

function EventCard({ event }) {
  const { tables, addTable, deleteEvent } = useContext(EventsContext)
  const { user } = useContext(AuthContext)
  const eventTables = tables.filter(t => t.eventId === event.id)

  const canDeleteEvent = usePermission(user?.role, 'canDeleteEvent')
  const canCreateTable = usePermission(user?.role, 'canCreateTable')

  return (
    <div className="border p-4 rounded mb-4">
      <h2 className="text-xl font-bold">{event.nombre}</h2>
      <p>{event.descripcion}</p>
      <p>📍 {event.lugar} | 📅 {event.fecha} | ⏰ {event.hora}</p>

      {canCreateTable && <TableForm eventId={event.id} onAddTable={addTable} />}
      <TableList tables={eventTables} />

      {canDeleteEvent && (
        <button
          onClick={() => deleteEvent(event.id)}
          className="bg-red-500 text-white px-2 py-1 rounded mt-2"
        >
          Borrar evento
        </button>
      )}
    </div>
  )
}

export default EventCard
