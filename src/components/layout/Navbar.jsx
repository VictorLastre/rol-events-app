import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

function Navbar() {
  const { user, logout } = useContext(AuthContext)

  if (!user) return null

  return (
    <nav style={{ borderBottom: '1px solid #ccc', marginBottom: '1rem' }}>
      <strong>Rol Events</strong>

      <span style={{ marginLeft: '1rem' }}>
        {user.email} ({user.role})
      </span>

      <button
        onClick={logout}
        style={{ marginLeft: '1rem' }}
      >
        Logout
      </button>
    </nav>
  )
}

export default Navbar
