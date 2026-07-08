import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { findUser } from './users'

const STORAGE_KEY = 'alexandria.session'
const AuthContext = createContext(null)

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStored)

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  const value = useMemo(
    () => ({
      user,
      isAuthed: !!user,
      isAdmin: user?.role === 'admin',
      // Returns the signed-in user (minus password) or null on bad credentials.
      login(email, password) {
        const found = findUser(email, password)
        if (!found) return null
        const { password: _pw, ...safe } = found
        setUser(safe)
        return safe
      },
      // Demo shortcut used by the social/quick buttons.
      loginAs(role) {
        const found = { admin: 'admin@alexandria.com', curator: 'julian@alexandria.com' }
        const email = found[role] || found.curator
        const u = { admin: 'admin123', curator: 'curator123' }
        return this.login(email, u[role] || 'curator123')
      },
      // Registers a lightweight curator profile (demo only, not persisted server-side).
      register({ name, email }) {
        const safe = {
          role: 'curator',
          name: name || 'Nuevo Curador',
          email: (email || 'curador@alexandria.com').trim().toLowerCase(),
          title: 'Curator Tier',
          avatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBEm3LU9xYR5qpMw1203QXxv2yIqyi4DtacLgMbcIeBiD4kGbnbS_dTE-AipqlRnqkdBqby6soLB7_kt3jRK6X5NpREB4m9iCAcpf_RxuCMqOaJMgHDsLWZCs7AtQgqWElJqjyOmmTnNXgdVPzHleONPhh0-XSSzoQZZHrp5xxJMZn_wOI9PSI_UpPa5a2NCjvd_IIlGM7EX6OFJ3WpNb4svM9RUvMRvRJjq9Mj82-vEpHCCYxYg-Op9A',
        }
        setUser(safe)
        return safe
      },
      logout() {
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
