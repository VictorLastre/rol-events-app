import { createContext, useState, useEffect, useContext } from 'react'
import { AuthContext } from './AuthContext'

export const EventsContext = createContext()

export function EventsProvider({ children }) {
  const { user } = useContext(AuthContext)

  const [events, setEvents] = useState(() => {
    return JSON.parse(localStorage.getItem('events')) || []
  })

  const [tables, setTables] = useState(() => {
    return JSON.parse(localStorage.getItem('tables')) || []
  })

  /* =========================
     EVENTOS
  ========================== */

  const addEvent = (event) => {
    if (user?.role !== 'admin') {
      console.warn('Solo el admin puede crear eventos')
      return
    }

    setEvents(prev => [...prev, event])
  }

  const deleteEvent = (eventId) => {
    if (user?.role !== 'admin') {
      console.warn('Solo el admin puede borrar eventos')
      return
    }

    setEvents(prev => prev.filter(e => e.id !== eventId))
    setTables(prev => prev.filter(t => t.eventId !== eventId))
  }

  /* =========================
     MESAS
  ========================== */

  const addTable = (table) => {
    if (user?.role !== 'admin' && user?.role !== 'master') {
      console.warn('Solo admin o master pueden crear mesas')
      return
    }

    setTables(prev => [...prev, table])
  }

  const deleteTable = (tableId) => {
    if (user?.role !== 'admin' && user?.role !== 'master') {
      console.warn('Solo admin o master pueden borrar mesas')
      return
    }

    setTables(prev => prev.filter(t => t.id !== tableId))
  }

  const joinTable = (tableId, userEmail) => {
    if (!user) return

    setTables(prev =>
      prev.map(table => {
        if (table.id !== tableId) return table
        if (table.cerrada) return table
        if (table.jugadores.includes(userEmail)) return table

        const jugadoresActualizados = [...table.jugadores, userEmail]

        return {
          ...table,
          jugadores: jugadoresActualizados,
          cerrada: jugadoresActualizados.length >= table.cupo
        }
      })
    )
  }

  /* =========================
     PERSISTENCIA
  ========================== */

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events))
  }, [events])

  useEffect(() => {
    localStorage.setItem('tables', JSON.stringify(tables))
  }, [tables])

  return (
    <EventsContext.Provider
      value={{
        events,
        tables,
        addEvent,
        deleteEvent,
        addTable,
        deleteTable,
        joinTable
      }}
    >
      {children}
    </EventsContext.Provider>
  )
}
