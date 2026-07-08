import { useAuth } from '../auth/AuthContext'
import AdminSideNav from '../components/AdminSideNav'

export default function AdminSettings() {
  const { user } = useAuth()
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex selection:bg-primary-container selection:text-on-primary-container">
      {/* SideNavBar (shared, role-aware) */}
      <AdminSideNav />
      {/* Main Content Canvas */}
      <main className="flex-grow md:ml-72 flex flex-col w-full relative">
        {/* Top App Bar (Mobile Only for Navigation, or just Header on Desktop) */}
        <header className="bg-surface-container-lowest/80 backdrop-blur-xl md:hidden sticky top-0 z-40 flex justify-between items-center px-6 py-4 border-b-0 ghost-border">
          <h1 className="font-headline text-2xl font-bold italic text-primary">Fleet Control</h1>
          <button className="text-primary hover:text-primary transition-colors">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>
        <div className="p-6 md:p-12 lg:p-16 max-w-[1600px] mx-auto w-full flex-grow space-y-12">
          {/* Page Header */}
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-4xl lg:text-5xl text-on-surface tracking-tight">System Configuration</h2>
            <p className="font-body text-on-surface-variant max-w-2xl text-lg">Manage global fleet parameters, archival logs, and elevated access protocols.</p>
          </div>
          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 auto-rows-min">
            {/* Admin Identity Card (Spans 8 cols) */}
            <section className="col-span-1 md:col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 lg:p-10 flex flex-col lg:flex-row gap-10 items-start ghost-border transition-all hover:bg-surface-bright">
              <div className="relative flex-shrink-0">
                <img alt={user?.name || 'Profile Picture'} className="w-32 h-32 lg:w-48 lg:h-48 rounded-full object-cover ghost-border" src={user?.avatar} />
                <div className="absolute bottom-0 right-0 bg-tertiary-container text-on-tertiary-container p-2 rounded-full border-4 border-surface-container-lowest flex items-center justify-center" title="Global Admin Badge">
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                </div>
              </div>
              <div className="flex flex-col flex-grow gap-6 w-full">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-headline text-3xl text-on-surface">{user?.name || 'Elias Stirling'}</h3>
                    <span className="bg-tertiary text-on-tertiary font-label text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm">{user?.title || 'Global Admin'}</span>
                  </div>
                  <p className="font-body text-on-surface-variant text-sm">{user?.email || 'elias.stirling@alexandriadrive.com'} • ID: {user?.id || 'AD-EXEC-001'}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-outline-variant/15">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Department</span>
                    <span className="font-body text-on-surface font-medium">{user?.department || 'Curation & Fleet Strategy'}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Security Clearance</span>
                    <span className="font-body text-on-surface font-medium">{user?.clearance || 'Level 5 (Unrestricted)'}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Last Login</span>
                    <span className="font-body text-on-surface font-medium">Today, 08:42 AM GMT</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">2FA Status</span>
                    <span className="font-body text-primary font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">shield_lock</span> Active
                    </span>
                  </div>
                </div>
                <div className="mt-2 flex gap-4">
                  <button className="bg-surface-container-high text-primary font-label text-xs uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-surface-variant transition-colors flex items-center gap-2">
                    Edit Identity
                  </button>
                </div>
              </div>
            </section>
            {/* Quick Stats / System Status (Spans 4 cols) */}
            <section className="col-span-1 md:col-span-12 lg:col-span-4 flex flex-col gap-6">
              <div className="bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between h-full relative overflow-hidden ghost-border">
                {/* Abstract decorative element */}
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary-container rounded-full opacity-50 blur-2xl"></div>
                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-on-primary-container mb-2">
                    <span className="material-symbols-outlined">dns</span>
                    <span className="font-label text-xs uppercase tracking-widest">System Status</span>
                  </div>
                  <h3 className="font-headline text-3xl font-bold">Optimal</h3>
                  <p className="font-body text-sm text-primary-fixed-dim">All regional nodes responding within 12ms. No active alerts.</p>
                </div>
                <div className="relative z-10 mt-8">
                  <button className="text-on-primary font-label text-xs uppercase tracking-widest hover:underline flex items-center gap-1">
                    View Topology <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 flex items-center justify-between ghost-border hover:bg-surface-bright transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-xl">group</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body text-xl font-bold text-on-surface">24</span>
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Active Admins</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline">chevron_right</span>
              </div>
            </section>
            {/* System Preferences (Spans 6 cols) */}
            <section className="col-span-1 md:col-span-6 bg-surface-container-lowest rounded-xl p-8 ghost-border">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary text-2xl">tune</span>
                <h3 className="font-headline text-2xl text-on-surface">Preferences</h3>
              </div>
              <div className="space-y-6">
                {/* Toggle Item */}
                <div className="flex items-center justify-between group">
                  <div className="flex flex-col gap-1">
                    <span className="font-body font-medium text-on-surface">Archival Mode</span>
                    <span className="font-body text-sm text-on-surface-variant">Automatically store inactive vehicle records.</span>
                  </div>
                  <button aria-pressed="true" className="w-12 h-6 bg-primary rounded-full relative flex items-center px-1 transition-colors">
                    <span className="w-4 h-4 bg-on-primary rounded-full transform translate-x-6 transition-transform"></span>
                  </button>
                </div>
                <div className="w-full h-[1px] bg-outline-variant/15"></div>
                {/* Toggle Item */}
                <div className="flex items-center justify-between group">
                  <div className="flex flex-col gap-1">
                    <span className="font-body font-medium text-on-surface">Executive Summaries</span>
                    <span className="font-body text-sm text-on-surface-variant">Receive daily digest of fleet movements.</span>
                  </div>
                  <button aria-pressed="false" className="w-12 h-6 bg-surface-container-highest rounded-full relative flex items-center px-1 transition-colors">
                    <span className="w-4 h-4 bg-outline rounded-full transform translate-x-0 transition-transform"></span>
                  </button>
                </div>
                <div className="w-full h-[1px] bg-outline-variant/15"></div>
                {/* Select Item */}
                <div className="flex flex-col gap-2">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Default Regional View</label>
                  <select className="w-full bg-surface-bright border-outline-variant/30 text-on-surface font-body text-sm rounded-lg focus:ring-primary focus:border-primary transition-colors py-3">
                    <option>North America (NA-East)</option>
                    <option>Europe (EU-Central)</option>
                    <option>Asia Pacific (AP-South)</option>
                    <option>Global (All Regions)</option>
                  </select>
                </div>
              </div>
            </section>
            {/* Activity Log (Spans 6 cols) */}
            <section className="col-span-1 md:col-span-6 bg-surface-container-lowest rounded-xl p-8 ghost-border flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-2xl">history</span>
                  <h3 className="font-headline text-2xl text-on-surface">Audit Log</h3>
                </div>
                <button className="text-primary font-label text-xs uppercase tracking-widest hover:underline">View All</button>
              </div>
              <div className="flex flex-col gap-6 flex-grow">
                {/* Log Entry */}
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0"></div>
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-sm text-on-surface">Modified acquisition status for <span className="font-semibold">Aston Martin DB11 (VIN..892)</span></p>
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider">Today, 10:24 AM • IP: 192.168.1.1</span>
                  </div>
                </div>
                {/* Log Entry */}
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2 rounded-full bg-outline-variant flex-shrink-0"></div>
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-sm text-on-surface">Approved rental contract <span className="font-semibold">#RC-9902</span></p>
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider">Yesterday, 14:15 PM • IP: 192.168.1.1</span>
                  </div>
                </div>
                {/* Log Entry */}
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2 rounded-full bg-error flex-shrink-0"></div>
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-sm text-on-surface">Failed authentication attempt</p>
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider">Oct 12, 09:00 AM • IP: Unknown</span>
                  </div>
                </div>
                {/* Log Entry */}
                <div className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-2 rounded-full bg-outline-variant flex-shrink-0"></div>
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-sm text-on-surface">System parameters updated</p>
                    <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-wider">Oct 10, 16:45 PM • Automated</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        {/* Footer */}
        <footer className="w-full py-12 bg-surface-dim dark:bg-surface-container-highest flex flex-col items-center gap-6 px-8 mt-auto border-t border-outline-variant/15">
          <h2 className="font-headline text-xl text-primary">Alexandria Drive</h2>
          <div className="flex gap-6 font-body text-sm italic text-on-surface-variant">
            <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline" href="#">Terms of Service</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors hover:underline" href="#">Archival Records</a>
          </div>
          <p className="font-body text-sm italic text-on-surface-variant">© 2024 Alexandria Drive. The Digital Curator of Premium Motion.</p>
        </footer>
      </main>
    </div>
  )
}
