import { useAuth } from '../auth/AuthContext'
import TopNav from '../components/TopNav'
import MobileTabBar from '../components/MobileTabBar'

export default function CuratorProfile() {
  const { user } = useAuth()
  return (
    <div className="antialiased min-h-screen flex flex-col font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar (shared, role-aware) */}
      <div className="hidden md:block">
        <TopNav />
      </div>
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative">
        {/* Left Sidebar / User Identity Anchor */}
        <aside className="lg:col-span-4 flex flex-col gap-12">
          <div className="flex flex-col gap-6 sticky top-32">
            <div className="relative w-32 h-32 rounded-full overflow-hidden ghost-border shadow-sm">
              <img className="w-full h-full object-cover" src={user?.avatar} alt={user?.name || ''} />
            </div>
            <div>
              <h1 className="font-headline text-5xl font-bold leading-tight text-on-surface mb-2">{user?.name || 'Julian Vance'}</h1>
              <p className="font-body text-on-surface-variant text-lg">{user?.email || 'julian.vance@example.com'}</p>
              <p className="font-body text-on-surface-variant text-lg">{user?.phone || '+1 (555) 019-8234'}</p>
            </div>
            <div className="bg-surface-container-low rounded-xl p-8 mt-6">
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-2">Membership Status</p>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <h2 className="font-headline text-2xl font-bold text-tertiary">{user?.title || 'Curator Tier'}</h2>
              </div>
              <p className="font-body text-sm mt-4 text-on-surface-variant/80">Member since {user?.memberSince || 2021}. Access to archival collections and priority reservations.</p>
            </div>
            <button className="mt-4 px-8 py-4 bg-surface-container-high text-primary hover:bg-surface-variant transition-colors rounded-xl font-label text-sm uppercase tracking-widest text-left flex justify-between items-center group">
              Edit Profile
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </aside>
        {/* Right Content / Bento Grid */}
        <div className="lg:col-span-8 flex flex-col gap-16">
          {/* Driving Profile Section */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-headline text-3xl text-on-surface font-semibold">Driving Profile</h3>
              <div className="flex-grow h-px bg-surface-dim"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest p-8 rounded-xl ghost-border flex flex-col gap-4">
                <span className="material-symbols-outlined text-primary text-3xl">sports_motorsports</span>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Preferred Style</p>
                  <p className="font-body text-xl font-medium text-on-surface">Grand Touring</p>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-xl ghost-border flex flex-col gap-4">
                <span className="material-symbols-outlined text-primary text-3xl">route</span>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Usual Range</p>
                  <p className="font-body text-xl font-medium text-on-surface">Coastal &amp; Scenic</p>
                </div>
              </div>
            </div>
          </section>
          {/* Archival Identity Section */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-headline text-3xl text-on-surface font-semibold">Archival Identity</h3>
              <div className="flex-grow h-px bg-surface-dim"></div>
            </div>
            <div className="bg-surface-container-lowest p-12 rounded-xl ghost-border relative overflow-hidden group cursor-pointer hover:bg-surface-container-low transition-colors duration-500">
              <div
                className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23094cb2' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                }}
              ></div>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-primary text-2xl">badge</span>
                    <h4 className="font-headline text-xl font-bold">Driver's License</h4>
                  </div>
                  <p className="font-body text-on-surface-variant max-w-md">Your verified archival document is securely stored. Essential for accessing premium fleet reservations.</p>
                  <div className="mt-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="font-label text-xs uppercase tracking-widest text-primary">Verified Active</span>
                  </div>
                </div>
                <div className="w-full md:w-64 aspect-[1.58] bg-surface-dim rounded-lg relative overflow-hidden ghost-border shadow-sm flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <img className="w-full h-full object-cover opacity-80 mix-blend-multiply" data-alt="A stylized, abstracted representation of a driver's license document in a minimalist, high-end editorial style. White background with subtle ghost borders and muted primary blue accents. Clean, sharp, and secure aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDH96SxpM0VAakYAPm3-zKIsmPSAPPYKufr__M66mduwTSapLPKjPuiY72dao-H9VwurX0W5Nmt8U14eHGyXoKmKcA-GfYRM68sHsF5uEnZhGVFqb7vb5o3jIANMcuWlLCG3TXfosVFufQBzE-WQOW-hcT0X53mPfeTHvKWrtqtSEnZ_7M6CQwCXlUCeqQrK478auX3QRCpsWTF9wTBSXzGuwnFuEgHxIdyo9Vvsuu4r76eZoDP0Jzthw" alt="" />
                </div>
              </div>
            </div>
          </section>
          {/* Wallet Section */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h3 className="font-headline text-3xl text-on-surface font-semibold">Wallet</h3>
              <div className="flex-grow h-px bg-surface-dim"></div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="bg-surface-container-lowest p-6 rounded-xl ghost-border flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-12 bg-surface-container-high rounded flex items-center justify-center text-primary font-bold italic">VISA</div>
                  <div>
                    <p className="font-body font-medium text-on-surface">Visa ending in 4242</p>
                    <p className="font-label text-xs text-on-surface-variant mt-1">Expires 12/25</p>
                  </div>
                </div>
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant bg-surface-container py-1 px-3 rounded-full">Primary</span>
              </div>
              <button className="w-full py-6 flex items-center justify-center gap-3 text-primary font-label text-sm uppercase tracking-widest hover:bg-primary-container/10 rounded-xl transition-colors ghost-border border-dashed border-outline-variant/50">
                <span className="material-symbols-outlined">add</span>
                Add Payment Method
              </button>
            </div>
          </section>
        </div>
      </main>
      {/* Footer */}
      <footer className="w-full py-12 flex flex-col items-center gap-6 px-8 border-t border-outline-variant/15 bg-surface-dim mt-24">
        <div className="font-headline text-xl text-primary">Alexandria Drive</div>
        <p className="font-body text-sm italic text-on-surface-variant text-center">© 2024 Alexandria Drive. The Digital Curator of Premium Motion.</p>
        <div className="flex gap-6">
          <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline text-sm font-label" href="#">Terms of Service</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline text-sm font-label" href="#">Privacy Policy</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline text-sm font-label" href="#">Archival Records</a>
        </div>
      </footer>
      {/* SideNavBar (Mobile Only, shared) */}
      <MobileTabBar />
    </div>
  )
}
