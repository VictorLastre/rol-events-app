import { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Register() {
  const { register } = useContext(AuthContext)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nombre, setNombre] = useState('')
  const [role, setRole] = useState('player') // player o master

  const handleSubmit = (e) => {
    e.preventDefault()

    const success = register({ email, password, nombre, role })

    if (success) navigate('/events')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />

      <input
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />

      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="player">Jugador</option>
        <option value="master">Master</option>
      </select>

      <button type="submit">Registrar</button>
    </form>
  )
}

export default Register
