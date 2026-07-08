import { Link } from 'react-router-dom'
import MobileTabBar from '../components/MobileTabBar'

export default function FleetGalleryMobile() {
  return (
    <div className="bg-background text-on-surface font-body antialiased flex flex-col min-h-screen">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-40 bg-surface-container-lowest dark:bg-surface-dim flat no shadows">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <button aria-label="Menu" className="text-primary dark:text-primary-fixed-dim hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
          <h1 className="font-headline italic text-xl tracking-tight text-primary dark:text-primary-fixed-dim">Alexandria Drive</h1>
          <button aria-label="Notifications" className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined text-2xl">notifications</span>
          </button>
        </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 pb-[80px] md:pb-0 px-4 md:px-8 mt-2 max-w-7xl mx-auto w-full">
        {/* Page Header */}
        <div className="mb-6 pt-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-2">La Flota</h2>
          <p className="font-body text-on-surface-variant text-sm max-w-md">Una selección curada de los vehículos más distinguidos del mundo, listos para tu próximo viaje.</p>
        </div>
        {/* Filter Chips (Horizontal Scroll) */}
        <div className="flex overflow-x-auto no-scrollbar gap-3 mb-8 pb-2">
          <button className="whitespace-nowrap px-5 py-2 rounded-full bg-primary text-on-primary font-label text-sm tracking-wide transition-colors">Todos</button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container text-on-surface hover:bg-surface-variant font-label text-sm tracking-wide transition-colors outline outline-1 outline-outline-variant/30 outline-offset-[-1px]">Lujo</button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container text-on-surface hover:bg-surface-variant font-label text-sm tracking-wide transition-colors outline outline-1 outline-outline-variant/30 outline-offset-[-1px]">Deportivo</button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container text-on-surface hover:bg-surface-variant font-label text-sm tracking-wide transition-colors outline outline-1 outline-outline-variant/30 outline-offset-[-1px]">SUV</button>
          <button className="whitespace-nowrap px-5 py-2 rounded-full bg-surface-container text-on-surface hover:bg-surface-variant font-label text-sm tracking-wide transition-colors outline outline-1 outline-outline-variant/30 outline-offset-[-1px]">Eléctrico</button>
        </div>
        {/* Gallery Grid/List */}
        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Lucid Air */}
          <article className="flex flex-col rounded-xl overflow-hidden bg-surface-container-lowest outline outline-1 outline-outline-variant/15 group">
            <div className="relative h-64 w-full bg-surface-container-low overflow-hidden">
              <img alt="Lucid Air" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-in-out" data-alt="A pristine white Lucid Air electric luxury sedan parked on a sweeping coastal highway at dawn. Soft, ethereal morning light reflects off its aerodynamic curves and glass canopy. The scene conveys silent speed and technological elegance in a high-end, light-mode editorial aesthetic with subtle blue and gold highlights." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWMTwI8ljBi2UEXwihJfpa8GkaFX5hrozF4rOWUrUbWTCZZv_mdqsoJfhDtwl_AUeipnPWsaf8brBBUAebQZUhwZb6Y71S7S-1cTy1HMHbMPRFvNmxl7wweHP47ijVUsnk2SbYnpd98sNsddfNOYUw7q2Rr3UphoJONjWeMTuk_89bhs3tywo7QWXRHsHHmuTuIhB7YiEgs_XwaI78xSSCqWt2oomwzIGDbK8pHm4UvIMDyOkZwGIqMg" />
              <div className="absolute top-4 left-4 bg-tertiary/90 backdrop-blur-md text-on-tertiary px-3 py-1 rounded-full font-label text-xs tracking-wider uppercase">Electric</div>
              <button aria-label="Save" className="absolute top-4 right-4 text-on-surface/80 hover:text-on-surface bg-surface-container-lowest/50 backdrop-blur-md p-2 rounded-full transition-colors">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </button>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-headline text-2xl font-bold text-on-surface">Lucid Air Grand Touring</h3>
              </div>
              <div className="flex items-center text-on-surface-variant font-label text-xs mb-6 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px] mr-1">location_on</span>
                <span>Beverly Hills, CA</span>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Range</span>
                  <span className="font-body text-sm text-on-surface font-medium">516 mi</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">0-60</span>
                  <span className="font-body text-sm text-on-surface font-medium">3.0s</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Seats</span>
                  <span className="font-body text-sm text-on-surface font-medium">5</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-outline-variant/15">
                <div className="flex flex-col">
                  <span className="font-headline text-lg font-bold text-on-surface">$250</span>
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Por Día</span>
                </div>
                <Link to="/mis-reservas" className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-lg font-body text-sm font-medium hover:opacity-90 transition-opacity">Reservar</Link>
              </div>
            </div>
          </article>
          {/* Card 2: Porsche 911 */}
          <article className="flex flex-col rounded-xl overflow-hidden bg-surface-container-lowest outline outline-1 outline-outline-variant/15 group">
            <div className="relative h-64 w-full bg-surface-container-low overflow-hidden">
              <img alt="Porsche 911" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-in-out" data-alt="A sleek silver Porsche 911 Carrera parked in a stark, minimalist concrete architectural space. Dramatic angular shadows cut across the floor, highlighting the classic sports car silhouette. The lighting is crisp and cool, creating a high-contrast editorial look fitting a premium automotive journal, with subtle primary blue accents in the background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEqGE-kVHBe8M7WKWCC5sblzQvfsnQ0YH-Mx9Fbvp9zj7grG5wqqGU35I6TrEfwD4cYkJAmBS5xb6xGw0WqM6KN4MLCcni3fXFb8o6mrqmruVqdO1Qw9eUW5fLVGB9OIs5PtQaW6cCzCo9NN8SmMfSil-hMsG1KasvgKFxT33Ao1eOvXMJzKR-od4matz4KZFsgOFVUDcs5FPP6NppWIJs0vd0rfH2HMqYm6pFwIKS6KuxipJRkrCa2w" />
              <div className="absolute top-4 left-4 bg-tertiary/90 backdrop-blur-md text-on-tertiary px-3 py-1 rounded-full font-label text-xs tracking-wider uppercase">Sport</div>
              <button aria-label="Save" className="absolute top-4 right-4 text-on-surface/80 hover:text-on-surface bg-surface-container-lowest/50 backdrop-blur-md p-2 rounded-full transition-colors">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </button>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-headline text-2xl font-bold text-on-surface">Porsche 911 Carrera</h3>
              </div>
              <div className="flex items-center text-on-surface-variant font-label text-xs mb-6 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[14px] mr-1">location_on</span>
                <span>Malibu, CA</span>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Top Speed</span>
                  <span className="font-body text-sm text-on-surface font-medium">182 mph</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">0-60</span>
                  <span className="font-body text-sm text-on-surface font-medium">4.0s</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Seats</span>
                  <span className="font-body text-sm text-on-surface font-medium">2+2</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-outline-variant/15">
                <div className="flex flex-col">
                  <span className="font-headline text-lg font-bold text-on-surface">$450</span>
                  <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Por Día</span>
                </div>
                <Link to="/mis-reservas" className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-lg font-body text-sm font-medium hover:opacity-90 transition-opacity">Reservar</Link>
              </div>
            </div>
          </article>
        </div>
      </main>
      <MobileTabBar />
    </div>
  )
}
