import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { roleHome } from '../auth/users'

export default function LoginDesktop() {
  const { login, loginAs } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')

  const goAfterLogin = (user) => {
    navigate(from && from !== '/login' ? from : roleHome(user.role), { replace: true })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const user = login(email, password)
    if (!user) {
      setError('Credenciales incorrectas. Verifique su correo y contraseña.')
      return
    }
    goAfterLogin(user)
  }

  const quick = (role) => {
    const user = loginAs(role)
    if (user) goAfterLogin(user)
  }

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex items-center justify-center p-4 md:p-8">
      <main className="w-full max-w-[1440px] mx-auto bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row shadow-[0_40px_60px_-15px_rgba(27,28,29,0.06)] min-h-[800px]">
        {/* Image Canvas */}
        <section className="hidden md:block md:w-1/2 relative bg-surface-dim">
          <div
            className="absolute inset-0 bg-cover bg-center h-full w-full"
            data-alt="A highly detailed close-up of a premium luxury car interior."
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBmlBTjjdYdZup05GxOT1t3ooub4lDZqrVsiu4yzWA7Xbb7QNtudhhULk2CkJ2BvlSvJJKXdorz9tYUgmwX8UUcO9Npc7XvYR1memipk-PUJsMQPrK1q5BAsmtVb_OQf6nGbAJcX3Q27ct2e9IpkB0pwwMVz9360ZdvjIoVhkuW9xJ9kLDeK7A_k-2B-C3ewAcoJiKT8EG9xqmwkqdDbodxefFOAfHhQSWLQ6LX1-YuemLp6Ks4l0FLpA')" }}
          ></div>
          {/* Brand Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent p-12 flex flex-col justify-end">
            <h1 className="font-headline text-4xl font-bold italic text-on-surface mb-4">Alexandria Drive</h1>
            <p className="font-body text-on-surface-variant text-lg max-w-md">El curador digital del movimiento premium. Redefiniendo la experiencia del lujo automotriz.</p>
          </div>
        </section>
        {/* Form Canvas */}
        <section className="w-full md:w-1/2 flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24 bg-surface-container-lowest">
          <div className="w-full max-w-md mx-auto">
            {/* Mobile Brand Header (Hidden on Desktop) */}
            <div className="md:hidden mb-12 text-center">
              <h1 className="font-headline text-3xl font-bold italic text-primary">Alexandria Drive</h1>
            </div>
            <div className="mb-12">
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-2 tracking-tight">Iniciar Sesión</h2>
              <p className="font-body text-on-surface-variant">Acceda a su cuenta para continuar la experiencia.</p>
            </div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block font-label text-sm text-on-surface-variant" htmlFor="email">Correo Electrónico</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-on-surface-variant/50">
                    <span className="material-symbols-outlined text-xl">mail</span>
                  </span>
                  <input className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors font-body" id="email" name="email" placeholder="correo@ejemplo.com" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              {/* Password Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block font-label text-sm text-on-surface-variant" htmlFor="password">Contraseña</label>
                  <a className="font-label text-sm text-primary hover:underline hover:text-primary-container transition-colors" href="#">¿Olvidó su contraseña?</a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-on-surface-variant/50">
                    <span className="material-symbols-outlined text-xl">lock</span>
                  </span>
                  <input className="w-full pl-10 pr-10 py-3 bg-surface-container-lowest border border-outline-variant/30 rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors font-body" id="password" name="password" placeholder="••••••••" required type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant/50 hover:text-on-surface transition-colors focus:outline-none" type="button" onClick={() => setShowPw((v) => !v)}>
                    <span className="material-symbols-outlined text-xl">{showPw ? 'visibility' : 'visibility_off'}</span>
                  </button>
                </div>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-error font-label text-sm bg-error-container/60 rounded-lg px-4 py-3">
                  <span className="material-symbols-outlined text-[18px]">error</span>
                  {error}
                </div>
              )}
              {/* Actions */}
              <div className="pt-4">
                <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-lg font-label font-semibold tracking-wide hover:opacity-90 transition-opacity flex justify-center items-center gap-2" type="submit">
                  <span>Ingresar</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </form>
            {/* Demo credentials */}
            <div className="mt-6 rounded-lg bg-surface-container-low p-4">
              <p className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant mb-3">Acceso de demostración (clic para entrar)</p>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => quick('admin')} className="flex flex-col items-start gap-0.5 rounded-lg bg-surface-container-lowest px-4 py-3 ghost-border hover:bg-surface-bright transition-colors text-left">
                  <span className="font-label text-xs font-bold text-primary uppercase tracking-widest">Admin</span>
                  <span className="font-body text-[11px] text-on-surface-variant">admin@alexandria.com · admin123</span>
                </button>
                <button onClick={() => quick('curator')} className="flex flex-col items-start gap-0.5 rounded-lg bg-surface-container-lowest px-4 py-3 ghost-border hover:bg-surface-bright transition-colors text-left">
                  <span className="font-label text-xs font-bold text-primary uppercase tracking-widest">Curador</span>
                  <span className="font-body text-[11px] text-on-surface-variant">julian@alexandria.com · curator123</span>
                </button>
              </div>
            </div>
            {/* Divider */}
            <div className="mt-8 mb-8 flex items-center justify-center">
              <div className="h-px bg-outline-variant/30 flex-grow"></div>
              <span className="px-4 font-label text-xs text-on-surface-variant uppercase tracking-widest">o continuar con</span>
              <div className="h-px bg-outline-variant/30 flex-grow"></div>
            </div>
            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => quick('curator')} className="flex items-center justify-center gap-2 py-3 bg-surface-container-low border border-outline-variant/15 rounded-lg text-on-surface hover:bg-surface-container transition-colors" type="button">
                <img alt="Google" className="w-5 h-5 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYifdjOZBPR2Fth4bTIiwX-vpIiB0SOKDA7s7C8p9Vh3-nW8Xd4u60_51GVAHp2Krw4M8AvKx0sKS7KuiJUvyculmNHO8IzRy2RuhiXChrpnOPsfrUV84PiIqx_B2S9x4GC7SWRY6B4795AB24a5THl683LDZf9LRAi9ohiX8Oq5Z0lDBc-C5iNwAFJFP5Ky8eRcQnsilIoE7thPWneyF4Mo9kM9qBuBGj3pssShtLhOqXF8vMCGGQJw" />
                <span className="font-label text-sm">Google</span>
              </button>
              <button onClick={() => quick('curator')} className="flex items-center justify-center gap-2 py-3 bg-surface-container-low border border-outline-variant/15 rounded-lg text-on-surface hover:bg-surface-container transition-colors" type="button">
                <span className="material-symbols-outlined text-xl">apps</span>
                <span className="font-label text-sm">Apple</span>
              </button>
            </div>
            {/* Footer Text */}
            <div className="mt-12 text-center">
              <p className="font-body text-sm text-on-surface-variant">
                ¿Aún no tiene una cuenta?{' '}
                <Link className="text-primary hover:underline font-medium" to="/registro">Solicitar Acceso</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
