import { usePermission } from '../../utils/usePermission'
import { useContext } from 'react'
import { EventsContext } from '../../context/EventsContext'
import { AuthContext } from '../../context/AuthContext'

function TableCard({ table }) {
  const { joinTable, tables } = useContext(EventsContext)
  const { user } = useContext(AuthContext)

  const alreadyInEvent = tables.some(
    t =>
      t.eventId === table.eventId &&
      t.jugadores.includes(user.email)
  )

  const canJoin =
    usePermission(user?.role, 'canJoinTable') &&
    !table.cerrada &&
    !alreadyInEvent

  const { deleteTable } = useContext(EventsContext)

  const canDeleteTable =
    usePermission(user?.role, 'canDeleteTable') &&
    (user.role === 'admin' || table.master === user.email)
  
    
  return (
    <div>
      {table.imagen && (
        <img src={table.imagen} alt={table.titulo} width="200" />
      )}

      <h4>{table.titulo}</h4>
      <p><em>{table.sistema}</em></p>
      <p>{table.sinopsis}</p>
      <p>Master: {table.master}</p>
      <p>
        Jugadores: {table.jugadores.length}/{table.cupo}
      </p>

      {table.requisitos && (
        <p><strong>Requisitos:</strong> {table.requisitos}</p>
      )}

      <p>Estado: {table.cerrada ? 'Cerrada' : 'Abierta'}</p>

      {canJoin && (
        <button onClick={() => joinTable(table.id, user.email)}>
          Anotarse
        </button>
      )}

      {alreadyInEvent && (
        <p><em>Ya estás anotado en una mesa de este evento</em></p>
      )}

      {canDeleteTable && (
        <button onClick={() => deleteTable(table.id)}>
          Borrar mesa
        </button>
      )}

    </div>
  )
}

export default TableCard
