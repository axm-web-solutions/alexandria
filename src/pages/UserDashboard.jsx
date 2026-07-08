import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import TopNav from '../components/TopNav'

export default function UserDashboard() {
  const { user } = useAuth()
  const firstName = (user?.name || 'Julian Vance').split(' ')[0]
  return (
    <div className="bg-surface-container-lowest text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      <TopNav />
      {/* Main Canvas */}
      <main className="flex-1 w-full p-12 lg:p-16 max-w-7xl mx-auto">
        {/* Top Bar: Greeting */}
        <header className="mb-12 flex justify-between items-end fade-in-up">
          <div>
            <p className="font-label text-sm text-tertiary mb-2 uppercase tracking-widest font-semibold">Client Portal</p>
            <h2 className="font-headline text-5xl text-on-surface leading-tight">Welcome back, {firstName}.</h2>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="p-3 bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </header>
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Primary Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Section 1: Current Rental (Hero Card) */}
            <section className="bg-surface-container rounded-3xl overflow-hidden flex flex-col md:flex-row fade-in-up delay-100">
              <div className="md:w-1/2 h-64 md:h-auto relative">
                <img className="absolute inset-0 w-full h-full object-cover" data-alt="A cinematic, high-end editorial photograph of a sleek, dark metallic luxury sedan parked in a minimalist, architecturally stunning concrete driveway. The lighting is moody and dramatic, with soft, diffused highlights accentuating the car's curves against the brutalist architecture. The overall color palette relies on deep charcoal, slate greys, and stark whites, echoing a premium, scholarly automotive curatorship. The composition is asymmetrical, emphasizing the vehicle's elegance." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBnMfKE9_afEf1Iv_V-OFJeXsWW3I6ExLesyLaiYYDng6Z4855nstJZ3RcnolHi4T9Ddt_V2i9RNL73N5xq70JVw75fF6B7NVRNXm6gD7DaXbJLcSFNC64xB9-DIDmfkQCPz4K5Ai51gUHzFtXFVgfrI0HLIYADeFJmryAkQ4MKeyPmBFUY3YxCGVjnU0hEIDhjoSeilKGjBfvrXAOyRaHdykTpLhuHHIFIDFvojkYLuN0hFZFAoeHBQ" alt="" />
              </div>
              <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between bg-surface-container">
                <div>
                  <div className="inline-flex items-center gap-2 bg-surface-container-high px-3 py-1 rounded-full mb-6">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Active Motor</span>
                  </div>
                  <h3 className="font-headline text-3xl mb-2 text-on-surface">Porsche 911 Carrera S</h3>
                  <p className="font-body text-on-surface-variant mb-8 leading-relaxed">Currently stationed at the Alpine Retreat. Scheduled for return in 72 hours.</p>
                  <div className="flex items-center gap-8 mb-8">
                    <div>
                      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Return Date</p>
                      <p className="font-body font-medium">Oct 24, 2024</p>
                    </div>
                    <div>
                      <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-1">Daily Rate</p>
                      <p className="font-body font-medium">$450</p>
                    </div>
                  </div>
                </div>
                <Link to="/mis-reservas" className="self-start px-8 py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-label text-sm uppercase tracking-widest hover:opacity-90 transition-opacity">
                  Gestionar Reserva
                </Link>
              </div>
            </section>
            {/* Section 2: Rental History */}
            <section className="fade-in-up delay-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline text-2xl text-on-surface">Archival Records</h3>
                <Link className="font-label text-sm text-primary hover:underline uppercase tracking-widest" to="/mis-reservas">Ver Todo</Link>
              </div>
              <div className="flex flex-col gap-4">
                {/* History Item 1 */}
                <div className="bg-surface-container-low rounded-2xl p-6 flex items-center justify-between group hover:bg-surface-container transition-colors cursor-pointer">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden sm:block">
                      <img className="w-full h-full object-cover" data-alt="An elegant, close-up shot of the rear quarter panel of a vintage, pristine white classic sports car. The image focuses on the intricate details of the taillight and chrome accents, captured under soft, warm, diffused sunlight reminiscent of golden hour. The background is a beautifully blurred, out-of-focus lush green landscape, providing a stark, natural contrast to the mechanical perfection. The aesthetic is nostalgic yet refined, matching a premium rental archive." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDdAvTh_jf1QvXBuqmukpPuJy3sRskPp7JggLs1LFPvjfhIC54p8s0EOJlTSTa9FmQVMaL9ajAKaH9hUUxr9-lVk9kpa7At2jBSpybW9WjjwtPJkgVNbyqdPRXnZBKXTSUJh1rugZwo5UuKwPhmJe5lYLz4xiFf_lMqY8lvLfzUHCgmGQ1cmTess8_PCYcmHxigAO6wFAG8F5ZFtuhcss1-0siivEeWPQ8Hbl45bs5aVpa9ct5DZXG4w" alt="" />
                    </div>
                    <div>
                      <h4 className="font-headline text-lg text-on-surface mb-1">Mercedes-Benz SL Pagoda</h4>
                      <p className="font-body text-sm text-on-surface-variant">Sep 12 - Sep 15, 2024 • Coastal Route</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-body font-medium text-on-surface mb-1">$1,200</p>
                    <p className="font-label text-xs text-tertiary uppercase tracking-widest">Completed</p>
                  </div>
                </div>
                {/* History Item 2 */}
                <div className="bg-surface-container-low rounded-2xl p-6 flex items-center justify-between group hover:bg-surface-container transition-colors cursor-pointer">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 hidden sm:block bg-surface-variant flex items-center justify-center text-on-surface-variant">
                      <span className="material-symbols-outlined">directions_car</span>
                    </div>
                    <div>
                      <h4 className="font-headline text-lg text-on-surface mb-1">Aston Martin DB11</h4>
                      <p className="font-body text-sm text-on-surface-variant">Aug 05 - Aug 10, 2024 • City Center</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-body font-medium text-on-surface mb-1">$2,450</p>
                    <p className="font-label text-xs text-tertiary uppercase tracking-widest">Completed</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
          {/* Right Column: Profile & Secondary Info */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Section 3: Profile Info */}
            <section className="bg-surface-container rounded-3xl p-8 fade-in-up delay-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-6 ring-4 ring-surface-container-lowest">
                  <img className="w-full h-full object-cover" data-alt="A sophisticated editorial portrait of a sharply dressed individual in a tailored dark grey suit, set against a pristine, soft white backdrop. The lighting is classic studio style, casting subtle, flattering shadows that highlight the subject's confident, understated expression. The color palette is minimal, focusing on monochromatic tones with a hint of warm, archival gold in the subtle accessories. The mood is professional, exclusive, and aligned with a high-end concierge service." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqUucz0n9UyD5h1RLcc5BJ7j-A5Bo6zaodsTlJjqX9N4yXordeDreHVdM4e6Q5o-r_VW4EY19EpcqPpMTA7cUEAcNyVhpDyuq9REV-bs4U5liSTd35hc1xEjkA_CItcYDj9r73LxTqEkcC-mElPmTwFQCEB4XFdtFhipYRSnSpodHJ84eJalR1iGS-wWEDRi5r-q8xS0DyEU3HfVx854DQqvWbmHm4CKR3OCBjtf8_Iu8jhG7PjAj6TA" alt="" />
                </div>
                <h3 className="font-headline text-2xl text-on-surface mb-1">{user?.name || 'Julian Vance'}</h3>
                <p className="font-body text-sm text-on-surface-variant mb-6">{user?.email || 'julian.vance@example.com'}</p>
                <div className="bg-tertiary/10 text-tertiary px-4 py-2 rounded-full inline-flex items-center gap-2 mb-8">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                  <span className="font-label text-xs uppercase tracking-widest font-bold">Curator Tier</span>
                </div>
              </div>
              <div className="space-y-4 border-t border-outline-variant/15 pt-6">
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm text-on-surface-variant">Total Miles Driven</span>
                  <span className="font-body font-medium text-on-surface">4,209</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm text-on-surface-variant">Active Concierge</span>
                  <span className="font-body font-medium text-on-surface">Elena R.</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-body text-sm text-on-surface-variant">Payment Method</span>
                  <span className="font-body font-medium text-on-surface">Amex •••• 1004</span>
                </div>
              </div>
            </section>
            {/* Quick Action Widget */}
            <section className="bg-surface-container-highest rounded-3xl p-8 fade-in-up delay-300 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
              <div className="relative z-10 flex flex-col items-start gap-4">
                <span className="material-symbols-outlined text-3xl text-primary">airport_shuttle</span>
                <h4 className="font-headline text-xl text-on-surface">Request Transfer</h4>
                <p className="font-body text-sm text-on-surface-variant">Arrange premium transport to your next curated vehicle.</p>
                <span className="font-label text-xs text-primary uppercase tracking-widest mt-2 group-hover:underline">Book Now →</span>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
