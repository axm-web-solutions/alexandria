import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { roleHome } from '../auth/users'

export default function LoginMobile() {
  const { login, loginAs } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const go = (user) => navigate(roleHome(user.role), { replace: true })

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    const user = login(email, password)
    if (!user) {
      setError('Credenciales incorrectas.')
      return
    }
    go(user)
  }

  const quick = (role) => {
    const user = loginAs(role)
    if (user) go(user)
  }

  return (
    <div className="bg-surface-container-lowest text-on-surface antialiased min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* Hero Image Section */}
      <div className="relative w-full h-[371px] shrink-0 overflow-hidden rounded-b-[2rem]">
        <img className="absolute inset-0 w-full h-full object-cover" data-alt="A highly detailed, macro photograph of a luxury sports car interior dashboard. The focus is on pristine stitched beige leather and brushed aluminum accents. Natural, soft daylight streams in, creating a clean, bright, light-mode aesthetic consistent with high-end editorial curation. The mood is minimalist, premium, and refined." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqFW5zIxOqKZCX1EcZ_Uu8b21EjheRmPXjmoMzPiTisESkdGfENelv-sCi0Sepo6HCuAHNWkKqIewP8uhMZAyyiFyPR0W2pmOVgHCw_L1U_74saJiE9oRKYWDqE9gwkSuoCQvh74rovuvo6s8VFECdTzdLJOGJzmv1TTlesSNx5cPXh3_UtRbCTaUOdl22idr_s25iJc8LKEMegWm9AA-QJLbt6V7EjsSoJosULcMVfRMkLzCsd2euTg" alt="" />
        {/* Subtle gradient overlay for text legibility if needed, keeping it very light */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent"></div>
      </div>
      {/* Content Section */}
      <main className="flex-1 flex flex-col px-8 pt-10 pb-12 w-full max-w-md mx-auto">
        {/* Brand Header */}
        <header className="mb-10 text-center">
          <h1 className="font-headline text-4xl font-medium tracking-tight text-on-surface mb-2">
            Alexandria Drive
          </h1>
          <p className="font-body text-on-surface-variant text-sm">
            Curate your digital journey.
          </p>
        </header>
        {/* Login Form */}
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="relative">
            <label className="sr-only" htmlFor="email">Email Address</label>
            <input className="w-full bg-surface-container-lowest text-on-surface font-body px-4 py-3.5 rounded-lg ghost-border focus:ring-1 focus:ring-primary focus:outline-none transition-colors placeholder:text-on-surface-variant/50" id="email" placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="relative">
            <label className="sr-only" htmlFor="password">Password</label>
            <input className="w-full bg-surface-container-lowest text-on-surface font-body px-4 py-3.5 rounded-lg ghost-border focus:ring-1 focus:ring-primary focus:outline-none transition-colors placeholder:text-on-surface-variant/50" id="password" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-error font-label text-xs -mt-2">{error}</p>}
          <div className="flex justify-end mt-[-8px] mb-2">
            <a className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors underline-offset-4 hover:underline" href="#">
              Forgot Password?
            </a>
          </div>
          {/* Primary Action */}
          <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-body font-medium py-4 rounded-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-sm" type="submit">
            Sign In
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_forward</span>
          </button>
        </form>
        {/* Demo quick access */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button onClick={() => quick('admin')} className="rounded-lg bg-surface-container-low px-4 py-3 ghost-border active:scale-[0.99] transition-transform text-left">
            <span className="block font-label text-xs font-bold text-primary uppercase tracking-widest">Admin</span>
            <span className="block font-body text-[11px] text-on-surface-variant">admin123</span>
          </button>
          <button onClick={() => quick('curator')} className="rounded-lg bg-surface-container-low px-4 py-3 ghost-border active:scale-[0.99] transition-transform text-left">
            <span className="block font-label text-xs font-bold text-primary uppercase tracking-widest">Curador</span>
            <span className="block font-body text-[11px] text-on-surface-variant">curator123</span>
          </button>
        </div>
        {/* Social Login & Footer */}
        <div className="mt-10 pt-8 border-t border-surface-variant flex flex-col gap-4">
          {/* Secondary Buttons */}
          <button onClick={() => quick('curator')} className="w-full bg-surface-container-high text-on-surface font-body text-sm font-medium py-3.5 rounded-lg flex items-center justify-center gap-3 hover:bg-surface-variant transition-colors active:scale-[0.99]" type="button">
            <span className="material-symbols-outlined text-[1.25rem]">mail</span>
            Continue with Google
          </button>
          <button onClick={() => quick('curator')} className="w-full bg-surface-container-high text-on-surface font-body text-sm font-medium py-3.5 rounded-lg flex items-center justify-center gap-3 hover:bg-surface-variant transition-colors active:scale-[0.99]" type="button">
            <span className="material-symbols-outlined text-[1.25rem]">apps</span>
            Continue with Apple
          </button>
          {/* Tertiary Action */}
          <div className="mt-8 text-center">
            <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors group" to="/registro">
              No account yet?{' '}
              <span className="font-medium text-primary group-hover:underline underline-offset-4 decoration-primary/50">Request Access</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
