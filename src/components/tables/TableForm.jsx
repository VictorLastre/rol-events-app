import { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

function TableForm({ eventId, onAddTable }) {
  const { user } = useContext(AuthContext)

  const [sistema, setSistema] = useState('')
  const [titulo, setTitulo] = useState('')
  const [sinopsis, setSinopsis] = useState('')
  const [cupo, setCupo] = useState(4)
  const [requisitos, setRequisitos] = useState('')
  const [imagen, setImagen] = useState('')

  if (user.role !== 'master' && user.role !== 'admin') return null

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!titulo || !sistema || !sinopsis || cupo <= 0) {
      alert('Campos obligatorios incompletos')
      return
    }

    const newTable = {
      id: Date.now(),
      eventId,
      titulo,
      sistema,
      sinopsis,
      master: user.email,
      cupo,
      jugadores: [],
      requisitos,
      imagen,
      cerrada: false
    }

    onAddTable(newTable)

    setSistema('')
    setTitulo('')
    setSinopsis('')
    setCupo(4)
    setRequisitos('')
    setImagen('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h4>Crear mesa</h4>

      <input
        placeholder="Sistema"
        value={sistema}
        onChange={e => setSistema(e.target.value)}
      />

      <input
        placeholder="Título de la partida"
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
      />


      <textarea
        placeholder="Sinopsis"
        value={sinopsis}
        onChange={e => setSinopsis(e.target.value)}
      />

      <input
        type="number"
        min="1"
        value={cupo}
        onChange={e => setCupo(Number(e.target.value))}
      />

      <input
        placeholder="Requisitos (opcional)"
        value={requisitos}
        onChange={e => setRequisitos(e.target.value)}
      />

      <input
        placeholder="URL de imagen"
        value={imagen}
        onChange={e => setImagen(e.target.value)}
      />

      <button type="submit">Crear mesa</button>
    </form>
  )
}

export default TableForm
