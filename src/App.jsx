import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './auth/AuthContext'

import Home from './pages/Home'
import LoginDesktop from './pages/LoginDesktop'
import LoginMobile from './pages/LoginMobile'
import CuratorRegister from './pages/CuratorRegister'
import Fleet from './pages/Fleet'
import FleetGalleryMobile from './pages/FleetGalleryMobile'
import UserDashboard from './pages/UserDashboard'
import MyActivityMobile from './pages/MyActivityMobile'
import CuratorProfile from './pages/CuratorProfile'
import FleetReservations from './pages/FleetReservations'
import ControlCenter from './pages/ControlCenter'
import ControlCenterMobile from './pages/ControlCenterMobile'
import InventoryAdmin from './pages/InventoryAdmin'
import VehicleEditor from './pages/VehicleEditor'
import AdminSettings from './pages/AdminSettings'

// Guard de ruta: exige sesión; con `admin` exige además el rol admin.
function RequireAuth({ children, admin = false }) {
  const { isAuthed, isAdmin } = useAuth()
  const location = useLocation()
  if (!isAuthed) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (admin && !isAdmin) return <Navigate to="/tienda" replace />
  return children
}

// Botón flotante para ir al índice de pantallas (aid de demostración).
function IndexButton() {
  const { pathname } = useLocation()
  if (pathname === '/indice') return null
  return (
    <Link
      to="/indice"
      className="fixed bottom-24 right-6 z-[9999] flex items-center gap-2 rounded-full bg-surface-container-lowest/80 backdrop-blur-xl px-5 py-3 shadow-[0_10px_30px_-5px_rgba(9,76,178,0.25)] ghost-border text-primary font-label text-xs uppercase tracking-widest hover:bg-surface-container transition-colors"
      title="Ver todas las pantallas"
    >
      <span className="material-symbols-outlined text-[18px]">grid_view</span>
      <span className="hidden sm:inline">Índice</span>
    </Link>
  )
}

export default function App() {
  return (
    <>
      <Routes>
        {/* Público — la tienda es la portada; se puede navegar sin sesión */}
        <Route path="/" element={<Fleet />} />
        <Route path="/movil/tienda" element={<FleetGalleryMobile />} />
        <Route path="/indice" element={<Home />} />
        <Route path="/login" element={<LoginDesktop />} />
        <Route path="/movil/login" element={<LoginMobile />} />
        <Route path="/registro" element={<CuratorRegister />} />
        <Route path="/tienda" element={<Navigate to="/" replace />} />

        {/* Requiere sesión (cualquier rol) */}
        <Route path="/mi-actividad" element={<RequireAuth><UserDashboard /></RequireAuth>} />
        <Route path="/mis-reservas" element={<RequireAuth><FleetReservations /></RequireAuth>} />
        <Route path="/perfil" element={<RequireAuth><CuratorProfile /></RequireAuth>} />
        <Route path="/movil/mi-actividad" element={<RequireAuth><MyActivityMobile /></RequireAuth>} />

        {/* Requiere rol admin */}
        <Route path="/admin/control" element={<RequireAuth admin><ControlCenter /></RequireAuth>} />
        <Route path="/admin/inventario" element={<RequireAuth admin><InventoryAdmin /></RequireAuth>} />
        <Route path="/admin/vehiculo" element={<RequireAuth admin><VehicleEditor /></RequireAuth>} />
        <Route path="/admin/configuracion" element={<RequireAuth admin><AdminSettings /></RequireAuth>} />
        <Route path="/movil/control" element={<RequireAuth admin><ControlCenterMobile /></RequireAuth>} />

        {/* Alias antiguos → nuevas rutas */}
        <Route path="/fleet" element={<Navigate to="/tienda" replace />} />
        <Route path="/dashboard" element={<Navigate to="/mi-actividad" replace />} />
        <Route path="/reservations" element={<Navigate to="/mis-reservas" replace />} />
        <Route path="/profile" element={<Navigate to="/perfil" replace />} />
        <Route path="/register" element={<Navigate to="/registro" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <IndexButton />
    </>
  )
}
