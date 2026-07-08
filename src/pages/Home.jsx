import { Link, useNavigate } from 'react-router-dom'
import { SCREENS, GROUPS } from '../screens'
import { useAuth } from '../auth/AuthContext'

export default function Home() {
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface-container-lowest/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_40px_60px_-15px_rgba(27,28,29,0.06)]">
        <div className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-[1400px] mx-auto">
          <div className="font-headline text-2xl font-bold italic text-primary">Alexandria Drive</div>
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt="" className="w-9 h-9 rounded-full object-cover ghost-border" />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="font-label text-xs font-bold text-on-surface">{user.name}</span>
                <span className="font-label text-[10px] text-primary uppercase tracking-wider">
                  {isAdmin ? 'Global Admin' : 'Curator'}
                </span>
              </div>
              <button
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="ml-2 flex items-center gap-2 rounded-full bg-surface-container-high text-primary font-label text-xs uppercase tracking-widest px-4 py-2 hover:bg-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>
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
      </header>

      {/* Hero */}
      <section className="px-6 md:px-12 pt-20 pb-12 max-w-[1400px] mx-auto text-center w-full">
        <p className="font-label tracking-[0.3em] uppercase text-xs text-tertiary mb-6">React · Vite · Tailwind</p>
        <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tighter leading-tight mb-6">
          Índice de Pantallas
        </h1>
        <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
          Las {SCREENS.length} pantallas del diseño convertidas a componentes de React. Seleccione una para verla en vivo.
        </p>
      </section>

      {/* Groups */}
      <main className="flex-grow px-6 md:px-12 pb-24 max-w-[1400px] mx-auto w-full flex flex-col gap-16">
        {GROUPS.map((group) => {
          const screens = SCREENS.filter((s) => s.group === group)
          if (screens.length === 0) return null
          return (
            <section key={group}>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-headline text-3xl text-on-surface font-semibold">{group}</h2>
                <div className="flex-grow h-px bg-surface-dim"></div>
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                  {screens.length} {screens.length === 1 ? 'pantalla' : 'pantallas'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {screens.map((screen) => (
                  <Link
                    key={screen.path}
                    to={screen.path}
                    className="group bg-surface-container-lowest rounded-xl p-8 ghost-border flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:bg-surface-bright hover:shadow-[0_20px_40px_-10px_rgba(9,76,178,0.12)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-full bg-surface-container-high group-hover:bg-primary-container flex items-center justify-center text-primary group-hover:text-on-primary-container transition-colors">
                        <span className="material-symbols-outlined">{screen.icon}</span>
                      </div>
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant bg-surface-container py-1 px-3 rounded-full">
                        {screen.platform === 'mobile' ? 'Móvil' : 'Web'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline text-2xl text-primary leading-tight mb-2">{screen.title}</h3>
                      <p className="font-body text-sm text-on-surface-variant">{screen.description}</p>
                    </div>
                    <div className="mt-auto pt-4 flex items-center gap-2 text-primary font-label text-xs uppercase tracking-widest">
                      <span>{screen.path}</span>
                      <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 flex flex-col items-center gap-4 px-8 border-t border-outline-variant/15 bg-surface-dim">
        <div className="font-headline text-xl text-primary">Alexandria Drive</div>
        <p className="font-body text-sm italic text-on-surface-variant text-center">
          © 2024 Alexandria Drive. The Digital Curator of Premium Motion.
        </p>
      </footer>
    </div>
  )
}
