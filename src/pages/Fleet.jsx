import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import TopNav from '../components/TopNav'

const CATEGORIES = ['Todos', 'Lujo', 'Deportivo', 'SUV', 'Eléctrico']

const VEHICLES = [
  {
    id: 'lucid-sapphire',
    name: 'Lucid Air Sapphire',
    category: 'Eléctrico',
    location: 'Beverly Hills, CA',
    pricePerDay: 250,
    rating: 4.9,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAr8IJ3FXAP0Y3hkunUJ1YJWmmxB7PUOzwZ5xqmtFos8os-h1MeX7aFeNXhUCghLxpvWsZlwk-AtpXwpd0XgAjZRCtyyh4v1FcwahPuPdhvrvNU-aO6eZ8MNB2PIG0Ze4wxHMk3UQ0JBE6JOMjYLIRk_k1QoRp564exohRztfL9OiWq61ycxBXbl_crN-vSX1Er8NBRvDPgtE3Nn_IwxPICh6bb_4wcVpL1u519r1Jb1xAU5ByE6gO0rQ',
    specs: [
      { label: 'Autonomía', value: '683 km' },
      { label: '0–100', value: '2.0 s' },
      { label: 'Plazas', value: '5' },
    ],
  },
  {
    id: 'porsche-gt3',
    name: 'Porsche 911 GT3',
    category: 'Deportivo',
    location: 'Miami, FL',
    pricePerDay: 520,
    rating: 5.0,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeBqWkGpIV-jQYUJ9mJjVEMEjgrpf4vc3yMJ9GkyyDtzRrMBcyrIpEO2V_n7GQCdkxE6y_sngxzyTyCmIdrMD3meSLvOUi9e5agGMnsNVhRexQqSTTMa-VTBAF3mo9i3nHlLsWctjWQhxG_LMGnUPDNxQBLXHnQfJ-maLomNO4zNyTXQC6Gng5ZZ-0A5VndsXasfwlLhAMZQIPUTKEkTx21QkmrIoCIh-tWxys5O8gaym7CJ08H2n3vQ',
    specs: [
      { label: 'Vel. máx', value: '318 km/h' },
      { label: '0–100', value: '3.4 s' },
      { label: 'Plazas', value: '2' },
    ],
  },
  {
    id: 'range-rover-sv',
    name: 'Range Rover SV',
    category: 'SUV',
    location: 'Aspen, CO',
    pricePerDay: 410,
    rating: 4.8,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAsnpgRLM8EfpuHztOX7Bv4fpmkKO1V9QWWNFjnODUKGIoe7U9ggO4TfsyziO2hH-NvpeGw0HECZAfxT3cu__WN7n_ASL3udcGUtcXLZdlT6sPlYI4vi3C1SNJxLcQTUXu1JDEVn-kWkscg9fPYKIMEGiUE5RzSGOY-nv2EOv9-eWG2JgDUzI7VnOkRg74XoS4MaNf9z8Ebcd9Ns31o0TUb9xV5T8ZyPY8N7Bs756IB4V44RFbfB39q2A',
    specs: [
      { label: 'Consumo', value: '8.5 km/l' },
      { label: 'Vel. máx', value: '261 km/h' },
      { label: 'Plazas', value: '5' },
    ],
  },
  {
    id: 'maybach-s680',
    name: 'Maybach S 680',
    category: 'Lujo',
    location: 'Nueva York, NY',
    pricePerDay: 600,
    rating: 4.9,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgxbKcyBGsZBHGM3s0vGhX3Fhu1wwnwDasx3rKnKLZaQbySOHim2Aby6u6XWzpXrH1ydk1062pOcQ_82ph67hI9Lq671RlEgaETWHJ1um_JmbYxPFplE4yjrcWNUn2BJfFYio98TJc_5KLClgv1qoG9b85dnBgrMKnjLfC7Wlu3PfC9F7rKb9Sfo_Fe4SFNHeCcs7lHzCZqvJ4qFEDAuTVQmw1FRUG2d5bmgHwD3uoAm55SusqVcKNPg',
    specs: [
      { label: 'Motor', value: 'V12' },
      { label: 'Vel. máx', value: '210 km/h' },
      { label: 'Plazas', value: '4' },
    ],
  },
  {
    id: 'aston-db12',
    name: 'Aston Martin DB12',
    category: 'Lujo',
    location: 'Madrid, Centro',
    pricePerDay: 560,
    rating: 4.9,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDldAnlmHebMYRvit0IpKrcKMZKgyyalUt75Cv8d0489OX75HfETNW-u9-38qTlfEJCsU2GzyQ7KkZJ2MrstmVmYKhEiv1ChBKhH3BVmuRJkup37MJRpKESPF_b-QKuLYDrnGJw6T3qqwGBy4nVNBwTLOCWtl1NKPpug-CH0Lfrp82ae7XMNSccwYSMTNZL4QUyHBquHyVpW3ptoHwnpPzmAFLWulC9IzbB44X4DrrLRlVq6Fac5fhAbg',
    specs: [
      { label: 'Motor', value: 'V8 4.0' },
      { label: '0–100', value: '3.6 s' },
      { label: 'Plazas', value: '4' },
    ],
  },
  {
    id: 'range-rover-vogue',
    name: 'Range Rover Vogue',
    category: 'SUV',
    location: 'Marbella',
    pricePerDay: 380,
    rating: 4.7,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-QHA0Ev2wNnTClviHhftSE7m4IMLCzbD5x_sOxn8QSQk44Yv7FMzp3snLkO8kzBh_7-4vKquxSAnd7FL9nUCxBDGbxqRYui1b9Ur98GIEYBhXrh9cBBWvUooYVvz-w8UGZBE3__80vlezXDW8ch_UZAj6NC_3a9pOaDSmWp-AtLtoqlBcM_cV9ctsWcgnE6OYwUja713Uk1Bw3JaH5jRsjjBp844WXphgrBpYgLFDEtDC4ZtFhQqV5g',
    specs: [
      { label: 'Tracción', value: 'AWD' },
      { label: 'Maletero', value: '780 L' },
      { label: 'Plazas', value: '5' },
    ],
  },
  {
    id: 'lucid-grand-touring',
    name: 'Lucid Air Grand Touring',
    category: 'Eléctrico',
    location: 'Malibú, CA',
    pricePerDay: 270,
    rating: 4.8,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWMTwI8ljBi2UEXwihJfpa8GkaFX5hrozF4rOWUrUbWTCZZv_mdqsoJfhDtwl_AUeipnPWsaf8brBBUAebQZUhwZb6Y71S7S-1cTy1HMHbMPRFvNmxl7wweHP47ijVUsnk2SbYnpd98sNsddfNOYUw7q2Rr3UphoJONjWeMTuk_89bhs3tywo7QWXRHsHHmuTuIhB7YiEgs_XwaI78xSSCqWt2oomwzIGDbK8pHm4UvIMDyOkZwGIqMg',
    specs: [
      { label: 'Autonomía', value: '830 km' },
      { label: '0–100', value: '3.0 s' },
      { label: 'Plazas', value: '5' },
    ],
  },
  {
    id: 'porsche-carrera',
    name: 'Porsche 911 Carrera',
    category: 'Deportivo',
    location: 'Málaga',
    pricePerDay: 450,
    rating: 4.9,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDEqGE-kVHBe8M7WKWCC5sblzQvfsnQ0YH-Mx9Fbvp9zj7grG5wqqGU35I6TrEfwD4cYkJAmBS5xb6xGw0WqM6KN4MLCcni3fXFb8o6mrqmruVqdO1Qw9eUW5fLVGB9OIs5PtQaW6cCzCo9NN8SmMfSil-hMsG1KasvgKFxT33Ao1eOvXMJzKR-od4matz4KZFsgOFVUDcs5FPP6NppWIJs0vd0rfH2HMqYm6pFwIKS6KuxipJRkrCa2w',
    specs: [
      { label: 'Vel. máx', value: '293 km/h' },
      { label: '0–100', value: '4.0 s' },
      { label: 'Plazas', value: '4' },
    ],
  },
]

function VehicleCard({ v, index }) {
  return (
    <article
      className={`animate-fade-in-up stagger-${(index % 6) + 1} group bg-surface-container-lowest rounded-xl flex flex-col relative transition-all duration-500 hover:-translate-y-2 ghost-border hover:border-primary/30 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(9,76,178,0.15)] overflow-hidden`}
    >
      {/* Imagen */}
      <div className="h-56 w-full overflow-hidden relative bg-surface-container-high">
        <img
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={v.image}
          alt={v.name}
        />
        <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
          <span className="material-symbols-outlined text-[16px] text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          <span className="font-label text-sm font-semibold text-on-surface">{v.rating.toFixed(1)}</span>
        </div>
        <div className="absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
          <span className="font-label text-xs uppercase tracking-widest text-on-surface">{v.category}</span>
        </div>
      </div>
      {/* Contenido */}
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="font-headline text-2xl text-primary mb-1 leading-tight">{v.name}</h2>
        <div className="flex items-center gap-1.5 text-on-surface-variant font-label text-sm mb-6">
          <span className="material-symbols-outlined text-[16px]">location_on</span>
          <span>{v.location}</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-6 pt-5 border-t border-outline-variant/20">
          {v.specs.map((s) => (
            <div key={s.label} className="flex flex-col items-start">
              <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">{s.label}</span>
              <span className="font-body text-sm font-semibold text-on-surface">{s.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-outline-variant/20">
          <div className="flex flex-col">
            <span className="font-headline text-2xl font-bold text-on-surface">${v.pricePerDay}</span>
            <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Por día</span>
          </div>
          <Link
            to="/mis-reservas"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-xs uppercase tracking-widest hover:shadow-lg transition-all duration-300"
          >
            Reservar
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Fleet() {
  const [category, setCategory] = useState('Todos')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return VEHICLES.filter((v) => {
      const matchCat = category === 'Todos' || v.category === category
      const matchQuery = !q || v.name.toLowerCase().includes(q) || v.location.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [category, query])

  return (
    <div className="font-body antialiased min-h-screen flex flex-col bg-background">
      <TopNav />
      <main className="flex-grow flex flex-col w-full max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Hero */}
        <section className="pt-16 pb-10 text-center">
          <p className="font-label tracking-[0.3em] uppercase text-xs text-tertiary mb-4">Galería de Flota</p>
          <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tighter leading-tight mb-4">La Flota</h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            Una curaduría de movimiento premium. Elige tu vehículo, revisa sus datos y resérvalo en segundos.
          </p>
        </section>

        {/* Barra de filtros (sticky) */}
        <section className="sticky top-[88px] z-40 py-4 bg-background/90 backdrop-blur-md">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between p-4 rounded-xl bg-surface-container-low shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            {/* Chips de categoría */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={
                    category === c
                      ? 'px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs tracking-widest uppercase transition-transform hover:scale-105'
                      : 'px-5 py-2.5 rounded-full bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors shadow-sm'
                  }
                >
                  {c}
                </button>
              ))}
            </div>
            {/* Buscador */}
            <div className="relative w-full lg:w-72">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-on-surface-variant/60">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por modelo o ciudad…"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-surface text-on-surface font-body text-sm ghost-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>
          </div>
          <p className="mt-3 px-1 font-label text-xs uppercase tracking-widest text-on-surface-variant">
            {results.length} {results.length === 1 ? 'vehículo disponible' : 'vehículos disponibles'}
          </p>
        </section>

        {/* Grilla de vehículos */}
        {results.length > 0 ? (
          <section className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((v, i) => (
              <VehicleCard key={v.id} v={v} index={i} />
            ))}
          </section>
        ) : (
          <section className="py-24 flex flex-col items-center text-center gap-4">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/50">search_off</span>
            <p className="font-headline text-2xl text-on-surface">Sin resultados</p>
            <p className="font-body text-on-surface-variant max-w-sm">
              No hay vehículos que coincidan con tu búsqueda. Prueba con otra categoría o término.
            </p>
            <button
              onClick={() => {
                setCategory('Todos')
                setQuery('')
              }}
              className="mt-2 px-6 py-3 rounded-full bg-surface-container-high text-primary font-label text-xs uppercase tracking-widest hover:bg-surface-variant transition-colors"
            >
              Limpiar filtros
            </button>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 mt-8 flex flex-col items-center gap-4 px-8 border-t border-outline-variant/15 bg-surface-dim">
        <div className="font-headline text-xl text-primary">Alexandria Drive</div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Términos</a>
          <a className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Privacidad</a>
          <a className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Archivo</a>
        </div>
        <p className="font-body text-sm italic text-on-surface-variant/80 text-center">
          © 2024 Alexandria Drive. El Curador Digital del Movimiento Premium.
        </p>
      </footer>
    </div>
  )
}
