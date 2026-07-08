import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { roleHome } from '../auth/users'

export default function CuratorRegister() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = register({ name, email })
    navigate(roleHome(user.role), { replace: true })
  }

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full bg-surface-container-lowest shadow-[0_40px_60px_-15px_rgba(27,28,29,0.06)] rounded-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Column: Branding / Context */}
        <div className="w-full md:w-5/12 bg-surface-dim p-12 flex flex-col justify-between relative">
          <div
            className="absolute inset-0 z-0 opacity-20 pointer-events-none"
            data-alt="A macro shot of a sleek, silver vintage car hood ornament, out of focus in the background, creating a soft, elegant light mode aesthetic with cool blue and silver tones. The lighting is diffused and premium, evoking a sense of heritage and luxury mobility."
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBvDo-uBfnMW6B4VCDAXTqriJANXRQ-6onY1JIeHIZ8hZQ-GUxKDd4RA5wGAeIs7iX-sEC5Q6S-QFDUfaEqyDYhRS_kuQ-KJpitpHuVP14cnLRBwhqyB2Lw0RatN0lhynmFVaxfuZ3BwO1uXJ03ShLsnHCCjfeGv_8OW4qhqty7dsJ6gpZID4qPcNUQR0nIhG2esKJJXisf5fTTU9mtV95RUuDEl-pln1nUSLaRzwreyORv0G3lLDpCvQ')",
            }}
          ></div>
          <div className="relative z-10">
            <h1 className="font-headline text-2xl font-bold italic text-primary mb-2">Alexandria Drive</h1>
            <p className="font-label tracking-widest uppercase text-xs text-on-surface-variant">The Digital Curator of Premium Motion</p>
          </div>
          <div className="relative z-10 mt-16 md:mt-0">
            <h2 className="font-headline text-4xl leading-tight mb-6 text-on-background">
              Solicitud de <br />
              <span className="italic text-tertiary">Curador</span>
            </h2>
            <p className="font-body text-on-surface-variant text-sm leading-relaxed mb-8">
              El acceso a nuestra flota archival está estrictamente curado. Por favor, proporcione sus credenciales para ser considerado para la membresía.
            </p>
            <div className="flex items-center gap-4 text-xs font-label text-on-surface-variant">
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">lock</span> Transmisión Segura
              </span>
            </div>
          </div>
        </div>
        {/* Right Column: Application Form */}
        <div className="w-full md:w-7/12 p-12 bg-surface-container-lowest">
          <form className="space-y-10" onSubmit={handleSubmit}>
            {/* Section 1: Identidad */}
            <div>
              <h3 className="font-label text-xs uppercase tracking-widest text-secondary border-b border-outline-variant/15 pb-2 mb-6">Identidad</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-on-background font-body mb-2" htmlFor="full-name">Nombre Completo</label>
                  <input autoComplete="name" className="mt-1 block w-full border-0 bg-surface-container-lowest ring-1 ring-inset ring-outline-variant/50 focus:ring-2 focus:ring-inset focus:ring-primary rounded-sm p-3 text-sm transition-all" id="full-name" name="full-name" placeholder="Ej. Juan Pérez" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-on-background font-body mb-2" htmlFor="email">Dirección de Correo Electrónico</label>
                  <input autoComplete="email" className="mt-1 block w-full border-0 bg-surface-container-lowest ring-1 ring-inset ring-outline-variant/50 focus:ring-2 focus:ring-inset focus:ring-primary rounded-sm p-3 text-sm transition-all" id="email" name="email" placeholder="juan@ejemplo.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
            </div>
            {/* Section 2: Credenciales */}
            <div>
              <h3 className="font-label text-xs uppercase tracking-widest text-secondary border-b border-outline-variant/15 pb-2 mb-6">Credenciales</h3>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-outline-variant/20 border-dashed rounded-lg bg-surface-container-low/50 hover:bg-surface-container-low transition-colors cursor-pointer group">
                <div className="space-y-2 text-center">
                  <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary transition-colors">badge</span>
                  <div className="flex text-sm text-on-surface-variant justify-center">
                    <label className="relative cursor-pointer rounded-sm bg-transparent font-medium text-primary hover:text-primary-container focus-within:outline-none" htmlFor="file-upload">
                      <span>Cargar Licencia de Conducir</span>
                      <input className="sr-only" id="file-upload" name="file-upload" type="file" />
                    </label>
                    <p className="pl-1">o arrastre y suelte</p>
                  </div>
                  <p className="text-xs text-outline font-label">JPG, PNG o PDF. Máximo 5MB.</p>
                </div>
              </div>
            </div>
            {/* Section 3: Preferencias */}
            <div>
              <h3 className="font-label text-xs uppercase tracking-widest text-secondary border-b border-outline-variant/15 pb-2 mb-6">Inclinación Estética</h3>
              <p className="text-sm text-on-surface-variant mb-4 font-body">Seleccione su categoría de interés principal.</p>
              <div className="grid grid-cols-2 gap-4">
                <label className="relative flex cursor-pointer rounded-lg bg-surface-container-low p-4 focus:outline-none has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container transition-colors">
                  <input defaultChecked className="sr-only" name="preference" type="radio" value="luxury" />
                  <span className="flex flex-col">
                    <span className="block text-sm font-medium mb-1 font-headline">Lujo Clásico</span>
                    <span className="block text-xs font-label opacity-80">Elegancia atemporal y confort supremo.</span>
                  </span>
                  <span className="material-symbols-outlined absolute top-4 right-4 opacity-0 has-[:checked]:opacity-100 transition-opacity">check_circle</span>
                </label>
                <label className="relative flex cursor-pointer rounded-lg bg-surface-container-low p-4 focus:outline-none has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container transition-colors">
                  <input className="sr-only" name="preference" type="radio" value="sport" />
                  <span className="flex flex-col">
                    <span className="block text-sm font-medium mb-1 font-headline">Rendimiento Deportivo</span>
                    <span className="block text-xs font-label opacity-80">Ingeniería de precisión y agilidad.</span>
                  </span>
                  <span className="material-symbols-outlined absolute top-4 right-4 opacity-0 has-[:checked]:opacity-100 transition-opacity">check_circle</span>
                </label>
              </div>
            </div>
            {/* Submission */}
            <div className="pt-6">
              <button className="w-full flex justify-center py-4 px-4 rounded-sm shadow-sm text-sm font-medium text-on-primary bg-gradient-to-r from-primary to-primary-container hover:from-primary-container hover:to-primary transition-all duration-300 font-label tracking-wide uppercase" type="submit">
                Enviar Solicitud
              </button>
              <p className="text-center text-xs text-outline mt-4 font-body italic">
                Al enviar, usted acepta nuestros <a className="text-primary hover:underline" href="#">Términos de Servicio</a> y <a className="text-primary hover:underline" href="#">Política de Privacidad</a>.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
