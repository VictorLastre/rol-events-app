import { useState } from 'react'

function EventForm({ onAddEvent }) {
  const [nombre, setNombre] = useState('')
  const [fecha, setFecha] = useState('')
  const [lugar, setLugar] = useState('')
  const [descripcion, setDescripcion] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!nombre || !fecha || !lugar) {
      alert('Completá todos los campos obligatorios')
      return
    }

    const newEvent = {
      id: Date.now(),
      nombre,
      fecha,
      lugar,
      descripcion
    }

    onAddEvent(newEvent)

    setNombre('')
    setFecha('')
    setLugar('')
    setDescripcion('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Crear evento</h3>

      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
      />

      <input
        placeholder="Lugar"
        value={lugar}
        onChange={(e) => setLugar(e.target.value)}
      />

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <button type="submit">Guardar evento</button>
    </form>
  )
}

export default EventForm
