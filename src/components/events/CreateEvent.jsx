import { useContext, useState } from 'react'
import { EventsContext } from '../../context/EventsContext'
import { usePermission } from '../../utils/usePermission'

function CreateEvent() {
  const { addEvent } = useContext(EventsContext)
  const { canCreateEvent } = usePermission()
  console.log('PERMISO EVENTO:', canCreateEvent)

  const [titulo, setTitulo] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [lugar, setLugar] = useState('')
  const [descripcion, setDescripcion] = useState('')

  if (!canCreateEvent) return null

  const handleSubmit = (e) => {
  e.preventDefault()

  addEvent({
    id: crypto.randomUUID(),
    titulo,
    fecha,
    hora,
    lugar,
    descripcion
  })

    setTitulo('')
    setFecha('')
    setHora('')
    setLugar('')
    setDescripcion('')
  }

  return (
    <form onSubmit={handleSubmit}>
    <h3>Crear Evento</h3>

    <input
      placeholder="Título del evento"
      value={titulo}
      onChange={e => setTitulo(e.target.value)}
      required
    />

    <input
      type="date"
      value={fecha}
      onChange={e => setFecha(e.target.value)}
      required
    />

    <input
      type="time"
      value={hora}
      onChange={e => setHora(e.target.value)}
      required
    />

    <input
      placeholder="Lugar"
      value={lugar}
      onChange={e => setLugar(e.target.value)}
      required
    />

    <textarea
      placeholder="Descripción (opcional)"
      value={descripcion}
      onChange={e => setDescripcion(e.target.value)}
    />

    <button type="submit">Crear</button>
  </form>
  )
}

export default CreateEvent
