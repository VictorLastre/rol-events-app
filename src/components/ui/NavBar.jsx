import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

function NavBar() {
  const { user, logout } = useContext(AuthContext)

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
      <Link to="/">Home</Link> |{' '}
      {user ? (
        <>
          <span>Hola, {user.nombre} ({user.role})</span>
          <button onClick={logout} style={{ marginLeft: '10px' }}>Logout</button>
          {user.role === 'admin' && <Link to="/admin" style={{ marginLeft: '10px' }}>Panel Admin</Link>}
        </>
      ) : (
        <>
          <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  )
}

export default NavBar
