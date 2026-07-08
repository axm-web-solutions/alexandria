import MobileTabBar from '../components/MobileTabBar'

export default function MyActivityMobile() {
  return (
    <div className="bg-background text-on-surface antialiased overflow-x-hidden pb-24 md:pb-0">
      {/* TopAppBar (Mobile & Tablet) */}
      <header className="w-full top-0 sticky z-40 bg-surface-container-lowest dark:bg-surface-dim md:hidden flex justify-between items-center px-6 py-4 w-full">
        <button className="active:scale-95 duration-200 hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-on-surface text-2xl">menu</span>
        </button>
        <div className="font-headline italic text-xl tracking-tight text-primary dark:text-primary-fixed-dim">
          Alexandria Drive
        </div>
        <button className="active:scale-95 duration-200 hover:opacity-80 transition-opacity relative">
          <span className="material-symbols-outlined text-on-surface text-2xl">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
        </button>
      </header>
      {/* Main Canvas */}
      <main className="w-full max-w-4xl mx-auto md:pt-12 px-4 md:px-8 flex flex-col gap-10 mt-6 md:mt-0">
        {/* Welcome & Profile Summary */}
        <section className="flex justify-between items-end">
          <div>
            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">Curator's Dashboard</p>
            <h1 className="font-headline text-4xl md:text-5xl editorial-spacing font-medium text-on-surface">
              Welcome back,<br/>
              <span className="italic text-primary">Julian</span>.
            </h1>
          </div>
          <div className="hidden md:flex flex-col items-end text-right">
            <div className="w-12 h-12 rounded-full overflow-hidden mb-2 bg-surface-container-high border border-outline-variant/15">
              <img alt="Profile" className="w-full h-full object-cover" data-alt="A sophisticated, high-contrast black and white portrait of a modern professional, serving as an avatar placeholder. The lighting is cinematic, casting soft shadows that highlight refined features. The background is a pure, minimalist white to maintain the editorial aesthetic of the application." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVPWcRpNqMgJxiE7vhe2Dt8s7ru6gGkX5y3DtgNKYNbLu31PY6SSFmcG0W4v2AtQBTK73z1VVorWpqeJ2CACjA6L3idwlII8hUad4RCLQ0eV-vqPJ90T5xfqOfiWftRG0wn3uPuYIk6eLJqrqiFV9ayU2Tpb0X9hv2KPBLlY5R8z7WjWIzx9lxJ6Pd2h8w9-6jCqMdOYX6MZU4iL7bcV9MCkxc2cGg6_I48o4Sn4BF7Plf9cYbmh7IiQ"/>
            </div>
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Tier: <span className="text-tertiary font-bold">Archival</span></p>
          </div>
        </section>
        {/* Active Motor Card */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-medium text-on-surface">Active Motor</h2>
            <span className="font-label text-[10px] uppercase tracking-widest bg-primary/10 text-primary px-2 py-1 rounded-sm font-semibold">In Possession</span>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/15 flex flex-col shadow-sm">
            <div className="w-full h-64 md:h-96 relative bg-surface-container-low">
              <img alt="Porsche 911" className="w-full h-full object-cover" data-alt="A cinematic, high-end editorial photograph of a pristine Porsche 911 parked in front of minimalist, brutalist architecture. The car's sleek lines are highlighted by soft, diffused daylight. The color palette emphasizes cool grays, deep blues, and the stark white of the building, creating a highly polished, premium automotive aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9soiswzJMQQln4khwL6BI2cIrLjw-Ujm0-IWg1aFkaZdD7zPb4qlK4uFyt5hpNS3gnSgT7tvyR5Q5t5wkZ7CJinWBmlCelXtZTAt0Rlkob5uLTKuSEnxXpnOjnODru_RovkbutrcNFgGTMf-j7jZZan-5tNr4ggTZsnKwxymRX7M6_eW3pfeSCBhkaLzhbhCTZ0E3pQeipB7_yptviXU13oM2_oQ7Wk03EYLAuBMBRiNXHzK791VtWA"/>
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-on-surface-variant">location_on</span>
                <span className="font-body text-sm font-medium text-on-surface">Upper East Side</span>
              </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">2023 · Coupe</p>
                  <h3 className="font-headline text-3xl font-medium text-on-surface">Porsche 911 Carrera S</h3>
                  <p className="font-body text-sm text-on-surface-variant mt-2 max-w-md">Precision engineering meets timeless design. A vehicle curated for the purest driving experience.</p>
                </div>
                <div className="flex flex-col gap-1 md:items-end">
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Return by</p>
                  <p className="font-body font-medium text-on-surface">Oct 24, 10:00 AM</p>
                </div>
              </div>
              <button className="w-full md:w-auto self-start bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-sm uppercase tracking-widest font-semibold py-4 px-8 rounded-sm hover:opacity-90 transition-opacity flex justify-center items-center gap-2">
                <span>Manage Reservation</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
        {/* Archival Records (Past Rentals) */}
        <section className="flex flex-col gap-6 mt-4">
          <div className="flex items-center justify-between border-b border-outline-variant/15 pb-2">
            <h2 className="font-headline text-xl font-medium text-on-surface">Archival Records</h2>
            <button className="font-label text-xs uppercase tracking-widest text-primary hover:underline flex items-center gap-1">
              View Ledger <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </button>
          </div>
          <div className="flex flex-col gap-0">
            {/* Record 1 */}
            <div className="flex items-center gap-4 py-4 border-b border-outline-variant/15 hover:bg-surface-container-low/50 transition-colors cursor-pointer group px-2 rounded-sm -mx-2">
              <div className="w-16 h-12 rounded-sm overflow-hidden bg-surface-container shrink-0">
                <img alt="Aston Martin DB5" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A moody, high-contrast close-up shot of the front grille of a classic Aston Martin DB5, showcasing its iconic chrome details against a dark, shadowy background. The image has a grainy, cinematic film quality consistent with a high-end editorial automotive archival aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZidJaKodD65G_7-oQE51rPIMqHxfQfMKLe3GUBlCv4njVb2_pgy4Q5SaJ58rSMw5R2J6rXL5jFNl44CDvjVqIwZJMKN-2u3pnFoBI-_L_clPXpcL7wBDD9mdLlyfFaJIVh9kHx2jJ-ySMPVEa3u2ZZZm8rdXKi4Ob1sFyNeSF5mJleJtrCNUkRf4FTmBG77KI4mv5rMHwtLdTYjs8bz3OTPxnOv_WxelelDRhUz27nHG6YkECPL-XPw"/>
              </div>
              <div className="flex-grow flex flex-col justify-center">
                <h4 className="font-headline text-base font-medium text-on-surface group-hover:text-primary transition-colors">Aston Martin DB5</h4>
                <p className="font-body text-xs text-on-surface-variant">Sep 12 – Sep 15, 2023</p>
              </div>
              <div className="shrink-0 flex items-center">
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant bg-surface-variant/50 px-2 py-1 rounded-sm">Concluded</span>
              </div>
            </div>
            {/* Record 2 */}
            <div className="flex items-center gap-4 py-4 border-b border-outline-variant/15 hover:bg-surface-container-low/50 transition-colors cursor-pointer group px-2 rounded-sm -mx-2">
              <div className="w-16 h-12 rounded-sm overflow-hidden bg-surface-container shrink-0">
                <img alt="Mercedes G-Class" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A sleek, minimalist editorial photo of the rear tail lights of a Mercedes-Benz G-Class at dusk. The glowing red lights contrast sharply against the cool, dark tones of the vehicle's angular body. The composition is highly structured, emphasizing clean lines and modern luxury." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByuUS12dzyWqFroO0gQA5AmVgr4TjdAC2AjEBsMnhVIObhsDJ9Ar4ZvoUXr53vjVKY3_OdUF061cuMH5qDMX0VLBhdzH3oNuRXnU8FQywGlYyGZLrcXGySvhDfzRPZCf-edB2-QrpWq7Hio_szQhUOT4TCu-TxGkAP9v-LSxR6rHOvte4jo48OgtOCHAcQPlsJQT0GJ8RFxJcNr3V4dm5EXvAP6mEHr6JN8gm_vcSuXTYGcvVGa75KZQ"/>
              </div>
              <div className="flex-grow flex flex-col justify-center">
                <h4 className="font-headline text-base font-medium text-on-surface group-hover:text-primary transition-colors">Mercedes G63 AMG</h4>
                <p className="font-body text-xs text-on-surface-variant">Aug 02 – Aug 05, 2023</p>
              </div>
              <div className="shrink-0 flex items-center">
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant bg-surface-variant/50 px-2 py-1 rounded-sm">Concluded</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MobileTabBar />
    </div>
  )
}
