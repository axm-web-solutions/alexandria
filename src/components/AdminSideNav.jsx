import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

// Barra lateral de administración, compartida por las pantallas /admin.
const ITEMS = [
  { label: 'Centro de Control', icon: 'dashboard', to: '/admin/control' },
  { label: 'Inventario', icon: 'directions_car', to: '/admin/inventario' },
  { label: 'Editor de Vehículos', icon: 'edit_note', to: '/admin/vehiculo' },
  { label: 'Configuración', icon: 'settings', to: '/admin/configuracion' },
]

export default function AdminSideNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const isActive = (to) => pathname === to
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-surface-container-low dark:bg-surface-dim h-screen w-72 left-0 top-0 fixed hidden md:flex flex-col py-8 space-y-2 z-50">
      <Link to="/admin/control" className="px-8 mb-8 flex flex-col">
        <h1 className="font-headline text-lg font-black text-on-surface">Fleet Control</h1>
        <span className="font-label text-xs font-semibold text-on-surface-variant">Operaciones Globales</span>
      </Link>
      <div className="flex flex-col space-y-2 flex-grow">
        {ITEMS.map((item) =>
          isActive(item.to) ? (
            <Link
              key={item.to}
              to={item.to}
              className="bg-primary-container text-on-primary-container rounded-full mx-4 px-6 py-3 flex items-center gap-3 opacity-80 transition-all"
            >
              <span className="material-symbols-outlined font-label text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                {item.icon}
              </span>
              <span className="font-label text-xs font-semibold uppercase tracking-widest">{item.label}</span>
            </Link>
          ) : (
            <Link
              key={item.to}
              to={item.to}
              className="text-on-surface-variant hover:bg-surface-variant/50 hover:translate-x-1 duration-200 rounded-full mx-4 px-6 py-3 flex items-center gap-3 transition-all"
            >
              <span className="material-symbols-outlined font-label text-xl">{item.icon}</span>
              <span className="font-label text-xs font-semibold uppercase tracking-widest">{item.label}</span>
            </Link>
          ),
        )}
      </div>
      <div className="px-4 mt-auto">
        <Link
          to="/admin/vehiculo"
          className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-xs font-semibold tracking-widest uppercase rounded-full py-3 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">add</span> Añadir Vehículo
        </Link>
      </div>
      <div className="px-8 mt-6 flex items-center gap-3">
        <img
          alt={user ? user.name : 'Admin'}
          className="w-10 h-10 rounded-full object-cover ghost-border"
          src={user?.avatar}
        />
        <div className="flex flex-col flex-grow">
          <span className="font-label text-xs font-bold text-on-surface">{user ? user.name : 'Admin'}</span>
          <span className="font-label text-[10px] text-primary uppercase tracking-wider">{user?.title || 'Global Admin'}</span>
        </div>
        <button onClick={handleLogout} className="text-on-surface-variant hover:text-error transition-colors" title="Cerrar sesión">
          <span className="material-symbols-outlined text-xl">logout</span>
        </button>
      </div>
    </nav>
  )
}
