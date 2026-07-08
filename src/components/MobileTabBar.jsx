import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

// Barra de pestañas inferior compartida por las pantallas móviles.
// Depende del rol: la pestaña "Control" solo aparece para admins.
export default function MobileTabBar() {
  const { pathname } = useLocation()
  const { isAdmin } = useAuth()

  const tabs = [
    { label: 'Tienda', icon: 'directions_car', to: '/movil/tienda' },
    { label: 'Actividad', icon: 'timeline', to: '/movil/mi-actividad' },
    ...(isAdmin ? [{ label: 'Control', icon: 'monitoring', to: '/movil/control' }] : []),
    { label: 'Perfil', icon: 'account_circle', to: '/perfil' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 w-full bg-surface-container-lowest/90 backdrop-blur-xl border-t border-surface-dim z-50 flex justify-around py-4 px-2 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const active = pathname === tab.to
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={`flex flex-col items-center gap-1 p-2 ${active ? 'text-primary' : 'text-on-surface-variant'}`}
          >
            <span
              className="material-symbols-outlined"
              style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className={`font-label text-[10px] uppercase ${active ? 'font-bold' : ''}`}>{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
