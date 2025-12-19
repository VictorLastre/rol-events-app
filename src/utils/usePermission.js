import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

export function usePermission() {
  const { user } = useContext(AuthContext)

  return {
    canCreateEvent: user?.role === 'admin',
    canCreateTable: user?.role === 'admin' || user?.role === 'master',
    isAdmin: user?.role === 'admin'
  }
}
