import TopNav from '../components/TopNav'

export default function FleetReservations() {
  return (
    <div className="bg-surface text-on-surface font-body h-full flex flex-col min-h-screen">
      <TopNav />
      {/* Main Content Canvas */}
      <main className="flex-grow max-w-[1920px] w-full mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">
        {/* Timeline Section */}
        <section className="lg:w-2/3 flex flex-col gap-10">
          <header>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-on-surface leading-tight mb-2">
              Mis Reservas
            </h1>
            <p className="font-body text-on-surface-variant text-lg">
              Supervisa y gestiona tus alquileres actuales y futuros con precisión.
            </p>
          </header>
          <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col gap-8 shadow-sm">
            <div className="flex justify-between items-center pb-6">
              <h2 className="font-headline text-2xl font-semibold">Alquileres Activos</h2>
              <button className="font-label text-sm font-semibold tracking-widest uppercase text-primary hover:underline">
                Ver Todos
              </button>
            </div>
            {/* Active Rental Card (Glassmorphism inspired layout within solid container) */}
            <div className="flex flex-col md:flex-row gap-8 items-stretch bg-surface-container-low rounded-lg overflow-hidden">
              <div className="md:w-2/5 relative min-h-[250px]">
                <img className="absolute inset-0 w-full h-full object-cover" data-alt="A sleek, dark gray luxury sedan parked on a clean, modern city street during golden hour. The car is gleaming, high-end editorial photography style, with soft natural light reflecting off its polished surface. The background is slightly out of focus, emphasizing the vehicle's elegant lines and premium feel. Shot with a subtle high-key aesthetic to match a sophisticated digital platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDldAnlmHebMYRvit0IpKrcKMZKgyyalUt75Cv8d0489OX75HfETNW-u9-38qTlfEJCsU2GzyQ7KkZJ2MrstmVmYKhEiv1ChBKhH3BVmuRJkup37MJRpKESPF_b-QKuLYDrnGJw6T3qqwGBy4nVNBwTLOCWtl1NKPpug-CH0Lfrp82ae7XMNSccwYSMTNZL4QUyHBquHyVpW3ptoHwnpPzmAFLWulC9IzbB44X4DrrLRlVq6Fac5fhAbg" alt="" />
              </div>
              <div className="md:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-headline text-2xl font-bold">2024 Aston Martin DB12</h3>
                      <p className="font-body text-on-surface-variant">Matrícula: LXR-992</p>
                    </div>
                    <span className="bg-primary/10 text-primary font-label text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                      En Curso
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mt-6">
                    <div>
                      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Recogida</p>
                      <p className="font-body font-medium">12 Oct 2024, 09:00</p>
                      <p className="font-body text-sm text-on-surface-variant">Madrid, Centro</p>
                    </div>
                    <div>
                      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Devolución</p>
                      <p className="font-body font-medium">18 Oct 2024, 18:00</p>
                      <p className="font-body text-sm text-on-surface-variant">Madrid, Aeropuerto</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-sm font-semibold tracking-widest uppercase px-6 py-3 rounded-lg hover:shadow-lg transition-all">
                    Gestionar
                  </button>
                  <button className="bg-surface-container-high text-primary font-label text-sm font-semibold tracking-widest uppercase px-6 py-3 rounded-lg hover:bg-surface-container-highest transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">shield</span>
                    Añadir Seguro
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* Upcoming Rentals */}
          <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col gap-8 shadow-sm">
            <h2 className="font-headline text-2xl font-semibold">Próximos Alquileres</h2>
            {/* Upcoming Card */}
            <div className="flex flex-col md:flex-row gap-6 p-6 rounded-lg bg-surface hover:bg-surface-container-low transition-colors group cursor-pointer border border-outline-variant/15">
              <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden shrink-0 relative">
                <img className="absolute inset-0 w-full h-full object-cover" data-alt="A pristine white luxury SUV parked on a gravel driveway in front of a modern minimalist villa. Bright, daylight lighting emphasizing the vehicle's robust yet elegant design. The scene conveys a sense of high-end travel and exclusivity, fitting an editorial style digital platform." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-QHA0Ev2wNnTClviHhftSE7m4IMLCzbD5x_sOxn8QSQk44Yv7FMzp3snLkO8kzBh_7-4vKquxSAnd7FL9nUCxBDGbxqRYui1b9Ur98GIEYBhXrh9cBBWvUooYVvz-w8UGZBE3__80vlezXDW8ch_UZAj6NC_3a9pOaDSmWp-AtLtoqlBcM_cV9ctsWcgnE6OYwUja713Uk1Bw3JaH5jRsjjBp844WXphgrBpYgLFDEtDC4ZtFhQqV5g" alt="" />
              </div>
              <div className="flex-grow flex flex-col justify-center">
                <h3 className="font-headline text-xl font-bold">2024 Range Rover Vogue</h3>
                <p className="font-body text-sm text-on-surface-variant mt-1">22 Nov 2024 - 28 Nov 2024</p>
              </div>
              <div className="flex items-center gap-4 justify-end">
                <button className="text-primary font-label text-sm font-semibold tracking-widest uppercase hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                  Modificar
                </button>
                <span className="material-symbols-outlined text-outline">chevron_right</span>
              </div>
            </div>
          </div>
        </section>
        {/* Sidebar Actions & Stats */}
        <aside className="lg:w-1/3 flex flex-col gap-8">
          {/* Analytics Bento Box */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <h3 className="font-headline text-xl font-semibold">Resumen de Flota</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-6 rounded-lg">
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-2">Total Días</p>
                <p className="font-headline text-3xl font-bold text-primary">42</p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-lg">
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-2">Próximos</p>
                <p className="font-headline text-3xl font-bold text-primary">3</p>
              </div>
            </div>
            <button className="w-full bg-surface-container-high text-on-surface font-label text-sm font-semibold tracking-widest uppercase px-6 py-4 rounded-lg hover:bg-surface-container-highest transition-colors flex justify-center items-center gap-2 mt-2">
              <span className="material-symbols-outlined">download</span>
              Descargar Historial
            </button>
          </div>
          {/* Calendar Widget Placeholder */}
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-headline text-xl font-semibold">Octubre 2024</h3>
              <div className="flex gap-2">
                <button className="p-1 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="p-1 text-on-surface-variant hover:text-primary"><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
            {/* Simple structural representation of calendar */}
            <div className="grid grid-cols-7 gap-1 text-center font-label text-xs">
              <div className="text-on-surface-variant py-2">L</div><div className="text-on-surface-variant py-2">M</div><div className="text-on-surface-variant py-2">X</div><div className="text-on-surface-variant py-2">J</div><div className="text-on-surface-variant py-2">V</div><div className="text-on-surface-variant py-2">S</div><div className="text-on-surface-variant py-2">D</div>
              {/* Empty */}
              <div></div><div></div>
              {/* Days */}
              <div className="py-2">1</div><div className="py-2">2</div><div className="py-2">3</div><div className="py-2">4</div><div className="py-2">5</div><div className="py-2">6</div>
              <div className="py-2">7</div><div className="py-2">8</div><div className="py-2">9</div><div className="py-2">10</div><div className="py-2">11</div>
              <div className="py-2 bg-primary text-on-primary rounded-full">12</div>
              <div className="py-2 bg-primary/20 text-primary">13</div><div className="py-2 bg-primary/20 text-primary">14</div>
              <div className="py-2 bg-primary/20 text-primary">15</div><div className="py-2 bg-primary/20 text-primary">16</div><div className="py-2 bg-primary/20 text-primary">17</div>
              <div className="py-2 bg-primary text-on-primary rounded-full">18</div>
              <div className="py-2">19</div><div className="py-2">20</div>
            </div>
          </div>
        </aside>
      </main>
      {/* Footer */}
      <footer className="bg-surface-dim mt-auto w-full py-12 flex flex-col items-center gap-6 px-8 border-t border-outline-variant/15 transition-opacity duration-300 hover:opacity-80">
        <div className="font-headline text-xl text-primary">
          Alexandria Drive
        </div>
        <div className="flex gap-6 font-body text-sm italic text-on-surface-variant">
          <a className="hover:text-primary transition-colors hover:underline" href="#">
            Terms of Service
          </a>
          <a className="hover:text-primary transition-colors hover:underline" href="#">
            Privacy Policy
          </a>
          <a className="hover:text-primary transition-colors hover:underline" href="#">
            Archival Records
          </a>
        </div>
        <div className="font-body text-sm italic text-on-surface-variant">
          © 2024 Alexandria Drive. The Digital Curator of Premium Motion.
        </div>
      </footer>
    </div>
  )
}
