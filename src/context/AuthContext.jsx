import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  // LOGIN
  const login = (email, password) => {
    // revisamos usuarios registrados en localStorage
    const storedUsers = JSON.parse(localStorage.getItem('users')) || []

    // buscar usuario válido
    const foundUser = storedUsers.find(u => u.email === email && u.password === password)

    if (!foundUser) {
      alert('Email o contraseña incorrectos')
      return false
    }

    const loggedUser = { email: foundUser.email, role: foundUser.role, nombre: foundUser.nombre }
    setUser(loggedUser)
    localStorage.setItem('user', JSON.stringify(loggedUser))
    return true
  }

  // LOGOUT
  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // REGISTER
  const register = ({ email, password, nombre, role }) => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || []

    if (storedUsers.some(u => u.email === email)) {
      alert('El email ya está registrado')
      return false
    }

    const newUser = { email, password, nombre, role }
    localStorage.setItem('users', JSON.stringify([...storedUsers, newUser]))

    const loggedUser = { email, role, nombre }
    setUser(loggedUser)
    localStorage.setItem('user', JSON.stringify(loggedUser))
    return true
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}
