import { useContext, useState } from 'react'
import { EventsContext } from '../../context/EventsContext'
import { usePermission } from '../../utils/usePermission'

function CreateTable({ eventId }) {
  const { addTable } = useContext(EventsContext)
  const { canCreateTable } = usePermission()
  console.log('PERMISO MESA:', canCreateTable)

  const [titulo, setTitulo] = useState('')
  const [sistema, setSistema] = useState('')
  const [sinopsis, setSinopsis] = useState('')
  const [cupo, setCupo] = useState(4)
  const [requisitos, setRequisitos] = useState('')
  const [imagen, setImagen] = useState('')

  if (!canCreateTable) return null

  const handleSubmit = (e) => {
    e.preventDefault()

    addTable({
      id: crypto.randomUUID(),
      eventId,
      titulo,
      sistema,
      sinopsis,
      cupo: Number(cupo),
      requisitos,
      imagen,
      master: 'yo', // o user.email si lo necesitás
      jugadores: [],
      cerrada: false
    })

    setTitulo('')
    setSistema('')
    setSinopsis('')
    setCupo(4)
    setRequisitos('')
    setImagen('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h4>Crear Mesa</h4>

      <input
        placeholder="Título de la partida"
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
        required
      />

      <input
        placeholder="Sistema (ej: D&D 5e)"
        value={sistema}
        onChange={e => setSistema(e.target.value)}
        required
      />

      <textarea
        placeholder="Sinopsis"
        value={sinopsis}
        onChange={e => setSinopsis(e.target.value)}
        required
      />

      <input
        type="number"
        min="1"
        placeholder="Cupo"
        value={cupo}
        onChange={e => setCupo(e.target.value)}
        required
      />

      <input
        placeholder="Requisitos (opcional)"
        value={requisitos}
        onChange={e => setRequisitos(e.target.value)}
      />

      <input
        placeholder="URL de imagen (opcional)"
        value={imagen}
        onChange={e => setImagen(e.target.value)}
      />

      <button type="submit">Crear Mesa</button>
    </form>
  )
}

export default CreateTable
