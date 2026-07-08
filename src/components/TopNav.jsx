import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

// Cabecera superior compartida por las pantallas de usuario (web).
// Los enlaces dependen del rol: "Administración" solo aparece para admins.
export default function TopNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, isAdmin, logout } = useAuth()

  const links = [
    { label: 'Tienda', to: '/' },
    { label: 'Mi Actividad', to: '/mi-actividad' },
    { label: 'Mis Reservas', to: '/mis-reservas' },
    ...(isAdmin ? [{ label: 'Administración', to: '/admin/control' }] : []),
  ]

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/'))

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-surface-container-lowest/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_40px_60px_-15px_rgba(27,28,29,0.06)]">
      <div className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-[1920px] mx-auto">
        <Link to="/" className="font-headline text-2xl font-bold italic text-primary">
          Alexandria Drive
        </Link>
        <nav className="hidden md:flex gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={
                isActive(l.to)
                  ? 'font-label tracking-widest uppercase text-primary border-b-2 border-primary pb-1 transition-all duration-300'
                  : 'font-label tracking-widest uppercase text-on-surface-variant/70 hover:text-primary transition-all duration-300'
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant/70 hover:text-primary transition-colors" title="Buscar">
            <span className="material-symbols-outlined">search</span>
          </button>
          {user ? (
            <>
              <button className="text-on-surface-variant/70 hover:text-primary transition-colors" title="Notificaciones">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <Link
                to="/perfil"
                className={isActive('/perfil') ? 'text-primary' : 'text-on-surface-variant/70 hover:text-primary transition-colors'}
                title={user.name}
              >
                <span className="material-symbols-outlined">account_circle</span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-on-surface-variant/70 hover:text-error transition-colors"
                title="Cerrar sesión"
              >
                <span className="material-symbols-outlined">logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-xs uppercase tracking-widest px-5 py-2.5 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              Iniciar Sesión
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
