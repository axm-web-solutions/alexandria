import AdminSideNav from '../components/AdminSideNav'

export default function InventoryAdmin() {
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex selection:bg-primary-container selection:text-on-primary-container">
      <AdminSideNav />
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-72 flex flex-col min-h-screen bg-surface">
        {/* Page Content */}
        <div className="flex-1 p-6 md:p-12 max-w-[1920px] mx-auto w-full">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="font-label text-xs uppercase tracking-widest text-tertiary mb-2 font-semibold">Operaciones Globales</p>
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight font-normal">Inventario de Flota</h2>
              <p className="font-body text-on-surface-variant mt-3 max-w-2xl leading-relaxed">Gestión detallada del catálogo de vehículos de lujo. Monitoreo en tiempo real de disponibilidad, mantenimiento y despliegue global.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-lg font-label text-xs font-semibold uppercase tracking-wider text-on-surface bg-surface-container-high hover:bg-surface-variant transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">filter_list</span>
                Filtros
              </button>
              <button className="px-5 py-2.5 rounded-lg font-label text-xs font-semibold uppercase tracking-wider text-on-surface bg-surface-container-high hover:bg-surface-variant transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Exportar
              </button>
            </div>
          </div>
          {/* Bento Grid Summary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Metric 1 */}
            <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between h-40">
              <div className="flex justify-between items-start">
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Flota Total</span>
                <span className="material-symbols-outlined text-outline">directions_car</span>
              </div>
              <div>
                <span className="font-headline text-4xl text-on-surface">142</span>
                <span className="font-body text-sm text-on-surface-variant ml-2">+3 este mes</span>
              </div>
            </div>
            {/* Metric 2 */}
            <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between h-40">
              <div className="flex justify-between items-start">
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Disponibles</span>
                <span className="material-symbols-outlined text-primary">check_circle</span>
              </div>
              <div>
                <span className="font-headline text-4xl text-on-surface">89</span>
                <span className="font-body text-sm text-on-surface-variant ml-2">62% de la flota</span>
              </div>
            </div>
            {/* Metric 3 */}
            <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between h-40">
              <div className="flex justify-between items-start">
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">En Mantenimiento</span>
                <span className="material-symbols-outlined text-tertiary">build</span>
              </div>
              <div>
                <span className="font-headline text-4xl text-on-surface">12</span>
                <span className="font-body text-sm text-tertiary ml-2">Atención requerida</span>
              </div>
            </div>
          </div>
          {/* Data Grid (High-Density Elegant Table Alternative) */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 p-6 bg-surface-container-low border-b border-outline-variant/15 font-label text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
              <div className="col-span-4 md:col-span-3">Vehículo</div>
              <div className="col-span-4 md:col-span-2">Estado</div>
              <div className="col-span-4 md:col-span-2 hidden md:block">Ubicación</div>
              <div className="col-span-3 hidden lg:block">Último Servicio</div>
              <div className="col-span-4 md:col-span-2 text-right">Acciones</div>
            </div>
            {/* Row 1 */}
            <div className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-surface-container transition-colors group">
              <div className="col-span-4 md:col-span-3 flex items-center gap-4">
                <div className="w-16 h-10 rounded bg-surface-variant overflow-hidden hidden sm:block">
                  <img className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" data-alt="A sleek, metallic silver high-end luxury sports car parked in a pristine, brilliantly lit minimal garage. The lighting is pure white studio softbox, casting precise, glossy reflections on the flawless bodywork. The background is a stark, smooth light-grey concrete to emphasize the car's dynamic profile. Clean, modern, editorial aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlpMIGNFuP6ayvUNLZaQxX2GZKXZes_V5uEHzD4awNuLsk9sT8y90iwKZYFKVnWq62yvQwYVKYtpKSrUxAMpLK4SSZ0dsGkEcIfJGqy-v3B9pqhJR2CNn9ELYhwbdJUfmqBQdGxuiJ_08flJ6gvWhZgbJEha5hmUZrzf2EQckyvCqz9bwuoWLcAMoEoa7bY2UYWGRJppAaw05BQHUzF5ROjBPtDSBPkOYMKxHx34LLNB1csNrfRkhP7g" alt="" />
                </div>
                <div>
                  <div className="font-headline font-bold text-on-surface">Aston Martin DB11</div>
                  <div className="font-body text-xs text-on-surface-variant mt-1">VIN: ...8X92 • V12 Volante</div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label text-[10px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Disponible
                </span>
              </div>
              <div className="col-span-4 md:col-span-2 hidden md:flex items-center gap-2 font-body text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Mónaco Hub
              </div>
              <div className="col-span-3 hidden lg:flex flex-col font-body text-sm text-on-surface-variant">
                <span>12 Oct 2023</span>
                <span className="text-xs text-outline">Inspección Nivel A</span>
              </div>
              <div className="col-span-4 md:col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-container-high transition-colors" title="Editar Detalles">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:text-error rounded-lg hover:bg-error-container/50 transition-colors" title="Retirar de Flota">
                  <span className="material-symbols-outlined text-[20px]">archive</span>
                </button>
              </div>
            </div>
            {/* Row 2 */}
            <div className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-surface-container transition-colors group border-t border-outline-variant/15">
              <div className="col-span-4 md:col-span-3 flex items-center gap-4">
                <div className="w-16 h-10 rounded bg-surface-variant overflow-hidden hidden sm:block">
                  <img className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" data-alt="A pristine white luxury SUV shown in a bright, modern architectural setting. Soft natural daylight filters through large glass windows, highlighting the clean geometric lines of the vehicle. The environment is airy, spacious, and upscale, featuring pale sandstone and minimalist white pillars. Highly detailed, high-key editorial photography style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsy0j6KhyqXGXLwHhIG5maah1q7JYxjIUp_q61m8BsoKtD2HDUzutO6NCNnp9JaLfdBh866FhKj58JciFoUprQyk8DBtkAazYuTb3v6pGZf1FowgTiDE2Vn6FWPt9JdmizSN80Nl1yNBcyRFDZmhD_C0Ah7foPLQtQjktI9-AOO4lYkEJh3vRzQIpjai4uKEMLgBA8zNacSwlWkqcph0h_SCdKk31dSP2_zH4IS-IXVJbz5x6LrIbFUA" alt="" />
                </div>
                <div>
                  <div className="font-headline font-bold text-on-surface">Range Rover SV</div>
                  <div className="font-body text-xs text-on-surface-variant mt-1">VIN: ...4B71 • Autobiography</div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label text-[10px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                  Alquilado
                </span>
              </div>
              <div className="col-span-4 md:col-span-2 hidden md:flex items-center gap-2 font-body text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Ginebra (En tránsito)
              </div>
              <div className="col-span-3 hidden lg:flex flex-col font-body text-sm text-on-surface-variant">
                <span>28 Sep 2023</span>
                <span className="text-xs text-outline">Limpieza Detallada</span>
              </div>
              <div className="col-span-4 md:col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-container-high transition-colors" title="Editar Detalles">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:text-error rounded-lg hover:bg-error-container/50 transition-colors" title="Retirar de Flota">
                  <span className="material-symbols-outlined text-[20px]">archive</span>
                </button>
              </div>
            </div>
            {/* Row 3 */}
            <div className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-surface-container transition-colors group border-t border-outline-variant/15">
              <div className="col-span-4 md:col-span-3 flex items-center gap-4">
                <div className="w-16 h-10 rounded bg-surface-variant overflow-hidden hidden sm:block">
                  <img className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" data-alt="A classic dark emerald green vintage luxury coupe parked inside a pristine, white clinical workshop setting. Intense, bright overhead lighting showcases the flawless paintwork and polished chrome details. The floor is seamless light grey epoxy. The mood is precise, archival, and meticulously curated. High-end automotive studio photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7b5S9nMYSy8VyJJcHMJyM6DIecFzIqYACsqtIfrZvHzXzAnSN4Fl6ymPzcj568IUHOUHJ0Nx0j9MkAppIG4eAhswQlGEvW2i0UCQd7QdueYUIHV-xe1uU60BYmL6avM0G6CzwmF6LdtT-k_ANjuPqSjvpYluFR1mwqZNir_Zm4pX0B9CiMAffRDBwwQ6rvPpeNTHBeYR8V1-_H_ZasllTNaIJeFQq1aztGCa1ZLm1Qe9I6k8-nzCBaQ" alt="" />
                </div>
                <div>
                  <div className="font-headline font-bold text-on-surface">Bentley Continental GT</div>
                  <div className="font-body text-xs text-on-surface-variant mt-1">VIN: ...9C22 • Mulliner</div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container/30 text-on-tertiary-container font-label text-[10px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                  Mantenimiento
                </span>
              </div>
              <div className="col-span-4 md:col-span-2 hidden md:flex items-center gap-2 font-body text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Londres Taller Central
              </div>
              <div className="col-span-3 hidden lg:flex flex-col font-body text-sm text-on-surface-variant">
                <span className="text-tertiary font-medium">En Progreso</span>
                <span className="text-xs text-outline">Revisión de Transmisión</span>
              </div>
              <div className="col-span-4 md:col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-container-high transition-colors" title="Editar Detalles">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:text-error rounded-lg hover:bg-error-container/50 transition-colors" title="Retirar de Flota">
                  <span className="material-symbols-outlined text-[20px]">archive</span>
                </button>
              </div>
            </div>
            {/* Row 4 */}
            <div className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-surface-container transition-colors group border-t border-outline-variant/15">
              <div className="col-span-4 md:col-span-3 flex items-center gap-4">
                <div className="w-16 h-10 rounded bg-surface-variant overflow-hidden hidden sm:block">
                  <img className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" data-alt="A sleek black high-performance electric sedan displayed in a minimalist white gallery space. The environment features soft, diffused light-mode illumination, casting very faint, elegant shadows on a pristine polished floor. The aesthetic is futuristic yet deeply refined and luxurious, with strong emphasis on the vehicle's aerodynamic silhouette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpACuELgMNoHO7cVl_w8DWHZewbEIqCI5gPasfb9ITWlBwcvtnrTNaTxPSzUKDIACKekaF1uuoL9rD3B_KxkdRwp6_RZBKSlL-wCPlJVQhGC4gEXOmDx7glrvogDGKJjpgje3DRV_T70GLUCI0rp2c3-IMpcqQg1TY4fwjZrwnb1W49KFW-i46imwoiKptJUT__Ff8aIMgF30Bj94CGDwrEf0JarJccf-j7o2PAQ9llc0-tS9IMFM4jA" alt="" />
                </div>
                <div>
                  <div className="font-headline font-bold text-on-surface">Porsche Taycan Turbo</div>
                  <div className="font-body text-xs text-on-surface-variant mt-1">VIN: ...2E45 • EV Performance</div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label text-[10px] font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                  Disponible
                </span>
              </div>
              <div className="col-span-4 md:col-span-2 hidden md:flex items-center gap-2 font-body text-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Zúrich Boutique
              </div>
              <div className="col-span-3 hidden lg:flex flex-col font-body text-sm text-on-surface-variant">
                <span>05 Nov 2023</span>
                <span className="text-xs text-outline">Diagnóstico Sistema Eléctrico</span>
              </div>
              <div className="col-span-4 md:col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-container-high transition-colors" title="Editar Detalles">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:text-error rounded-lg hover:bg-error-container/50 transition-colors" title="Retirar de Flota">
                  <span className="material-symbols-outlined text-[20px]">archive</span>
                </button>
              </div>
            </div>
          </div>
          {/* Pagination (Elegant text-based) */}
          <div className="flex justify-between items-center mt-8 px-2">
            <span className="font-body text-sm text-on-surface-variant">Mostrando 1-4 de 142 vehículos</span>
            <div className="flex gap-4">
              <button className="font-label text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 disabled:opacity-50" disabled>
                <span className="material-symbols-outlined text-[18px]">chevron_left</span> Anterior
              </button>
              <button className="font-label text-xs uppercase tracking-widest text-primary hover:text-primary-fixed transition-colors flex items-center gap-1">
                Siguiente <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
        {/* Footer */}
        <footer className="w-full py-12 bg-surface-dim dark:bg-surface-container-lowest flex flex-col items-center gap-6 px-8 border-t border-outline-variant/15 mt-auto">
          <div className="font-headline text-xl text-primary">Alexandria Drive</div>
          <div className="flex gap-6">
            <a className="font-body text-sm italic text-on-surface-variant hover:text-primary transition-colors duration-300 hover:opacity-80 hover:underline" href="#">Terms of Service</a>
            <a className="font-body text-sm italic text-on-surface-variant hover:text-primary transition-colors duration-300 hover:opacity-80 hover:underline" href="#">Privacy Policy</a>
            <a className="font-body text-sm italic text-on-surface-variant hover:text-primary transition-colors duration-300 hover:opacity-80 hover:underline" href="#">Archival Records</a>
          </div>
          <div className="font-body text-sm italic text-on-surface-variant">© 2024 Alexandria Drive. The Digital Curator of Premium Motion.</div>
        </footer>
      </main>
    </div>
  )
}
