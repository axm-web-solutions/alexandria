import MobileTabBar from '../components/MobileTabBar'

export default function ControlCenterMobile() {
  return (
    <div className="bg-background text-on-surface antialiased pb-24 md:pb-0 md:pl-72 selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* TopAppBar (Mobile) */}
      <header className="md:hidden w-full top-0 sticky bg-surface-container-lowest z-40">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <button className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined text-2xl" data-icon="menu">menu</span>
          </button>
          <h1 className="font-headline italic text-xl tracking-tight text-primary">Alexandria Drive</h1>
          <button className="text-on-surface-variant hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <span className="material-symbols-outlined text-2xl" data-icon="notifications">notifications</span>
          </button>
        </div>
        {/* Status Indicator */}
        <div className="bg-surface-container px-6 py-2 flex items-center justify-between">
          <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">System Status</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span>
            <span className="font-label text-xs font-bold text-tertiary">Optimal</span>
          </div>
        </div>
      </header>
      {/* Navigation Drawer (Desktop) */}
      <nav className="hidden md:flex flex-col h-full w-72 fixed left-0 top-0 bg-surface-container shadow-2xl p-4 z-40">
        <div className="mb-8 px-4 py-2">
          <h2 className="font-headline font-bold text-primary text-xl">Admin Console</h2>
        </div>
        <ul className="flex flex-col gap-2 flex-grow">
          {/* Active State */}
          <li>
            <a className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary font-semibold rounded-lg transition-transform duration-300 ease-in-out" href="#">
              <span className="material-symbols-outlined filled-icon" data-icon="directions_car">directions_car</span>
              <span className="font-body">Fleet Management</span>
            </a>
          </li>
          {/* Inactive States */}
          <li>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-variant/50 transition-all rounded-lg" href="#">
              <span className="material-symbols-outlined" data-icon="analytics">analytics</span>
              <span className="font-body">System Status</span>
            </a>
          </li>
          <li>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-variant/50 transition-all rounded-lg" href="#">
              <span className="material-symbols-outlined" data-icon="payments">payments</span>
              <span className="font-body">Revenue</span>
            </a>
          </li>
          <li>
            <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-variant/50 transition-all rounded-lg" href="#">
              <span className="material-symbols-outlined" data-icon="history_edu">history_edu</span>
              <span className="font-body">User Logs</span>
            </a>
          </li>
        </ul>
      </nav>
      {/* Main Content Canvas */}
      <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="mb-6 hidden md:block">
          <h2 className="font-headline text-3xl font-bold text-on-surface mb-2">Fleet Management</h2>
          <p className="font-body text-on-surface-variant">High-density overview of operational assets.</p>
        </div>
        {/* Metrics Grid (Bento Style) */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Metric Card 1 */}
          <div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-surface-container-high rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start z-10">
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Total Assets</span>
              <span className="material-symbols-outlined text-primary text-xl" data-icon="inventory_2">inventory_2</span>
            </div>
            <div className="z-10">
              <span className="font-headline text-3xl font-bold text-on-surface">1,248</span>
            </div>
          </div>
          {/* Metric Card 2 */}
          <div className="bg-surface-container-low p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-surface-variant rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start z-10">
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Available</span>
              <span className="material-symbols-outlined text-tertiary text-xl" data-icon="check_circle">check_circle</span>
            </div>
            <div className="z-10">
              <span className="font-headline text-3xl font-bold text-on-surface">892</span>
              <span className="font-body text-xs text-on-surface-variant ml-1">71%</span>
            </div>
          </div>
          {/* Metric Card 3 */}
          <div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-surface-container-high rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start z-10">
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">In Transit</span>
              <span className="material-symbols-outlined text-primary text-xl" data-icon="local_shipping">local_shipping</span>
            </div>
            <div className="z-10">
              <span className="font-headline text-3xl font-bold text-on-surface">315</span>
            </div>
          </div>
          {/* Metric Card 4 */}
          <div className="bg-error-container p-4 rounded-xl flex flex-col justify-between h-32 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-surface-container-lowest/30 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start z-10">
              <span className="font-label text-xs uppercase tracking-widest text-on-error-container">Maintenance</span>
              <span className="material-symbols-outlined text-error text-xl" data-icon="build">build</span>
            </div>
            <div className="z-10">
              <span className="font-headline text-3xl font-bold text-on-error-container">41</span>
            </div>
          </div>
        </section>
        {/* Live Telemetry Section */}
        <section className="bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row h-auto md:h-80">
          <div className="p-6 md:w-1/3 flex flex-col justify-between bg-surface-container-low">
            <div>
              <h3 className="font-headline text-lg font-bold text-on-surface mb-1 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" data-icon="satellite_alt">satellite_alt</span>
                        Live Telemetry
                    </h3>
              <p className="font-body text-sm text-on-surface-variant mb-4">Active tracking in high-density zones.</p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-surface-variant pb-2 last:border-0 last:pb-0">
                <span className="font-label text-xs text-on-surface-variant">Zone Alpha (NYC)</span>
                <span className="font-body text-sm font-semibold text-primary">142 active</span>
              </div>
              <div className="flex justify-between items-center border-b border-surface-variant pb-2 last:border-0 last:pb-0">
                <span className="font-label text-xs text-on-surface-variant">Zone Beta (LA)</span>
                <span className="font-body text-sm font-semibold text-primary">89 active</span>
              </div>
              <button className="w-full mt-2 py-2 bg-primary/10 text-primary font-label text-xs uppercase tracking-widest rounded-lg hover:bg-primary/20 transition-colors">
                        View Full Map
                    </button>
            </div>
          </div>
          {/* Simplified Map View */}
          <div className="h-48 md:h-full md:w-2/3 bg-surface-variant relative" data-alt="A highly detailed, simplified UI map view of a metropolitan area at night, high-end digital aesthetic. Dark mode palette with deep blues and blacks, intersected by glowing lines representing traffic or transit routes in stark white and electric blue. Subtle circular markers in gold indicating active vehicle telemetry. The overall mood is sleek, modern, and data-driven, suitable for an executive dashboard." data-location="New York" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCBF-KrGEr6TPmEDHhoBN-igA2GAathwhDJ1-cH2q9v2oThHke4tOl5qnhCprZhzLe0m4ePQUdgFdddh5xd6-TltVjkyARcnxLDVbOLvqaaQMuassPR92kcxExzwY4tFON-CgiBiFThdJxagcT69_8PTsg-ktKd1eDXmOFBKfhszovuFsXWf0th3sMcuUZ-5LXZNJJN-TKph2kOAbMQqoX8o8DbAlt-xlGDuAiKuxB3sjLdpwLxsRrO5g')" }}>
            {/* Overlay for data points (mockup) */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent flex items-center justify-center">
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-tertiary rounded-full shadow-[0_0_15px_rgba(109,94,0,0.8)] animate-pulse"></div>
              <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_rgba(9,76,178,0.8)] animate-pulse" style={{ animationDelay: "0.5s" }}></div>
              <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-tertiary rounded-full shadow-[0_0_15px_rgba(109,94,0,0.8)] animate-pulse" style={{ animationDelay: "1s" }}></div>
            </div>
          </div>
        </section>
        {/* Active Assignments List */}
        <section className="bg-surface-container-lowest rounded-xl p-4 md:p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline text-lg font-bold text-on-surface">Active Assignments</h3>
            <button className="text-primary font-label text-xs uppercase tracking-widest hover:opacity-80">Filter</button>
          </div>
          <div className="space-y-4">
            {/* List Item 1 */}
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline font-bold">
                            E
                        </div>
                <div>
                  <p className="font-body font-semibold text-on-surface">Eleanor Vance</p>
                  <p className="font-body text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]" data-icon="car_rental">car_rental</span>
                                S-Class Sedan (ID: 442)
                            </p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="inline-block px-2 py-1 rounded bg-tertiary/10 text-tertiary font-label text-[10px] uppercase tracking-wider font-bold mb-1">En Route</span>
                <span className="font-body text-xs text-on-surface-variant">ETA: 12 min</span>
              </div>
            </div>
            {/* List Item 2 */}
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-headline font-bold">
                            M
                        </div>
                <div>
                  <p className="font-body font-semibold text-on-surface">Marcus Halberstram</p>
                  <p className="font-body text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]" data-icon="car_rental">car_rental</span>
                                Executive SUV (ID: 109)
                            </p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="inline-block px-2 py-1 rounded bg-primary/10 text-primary font-label text-[10px] uppercase tracking-wider font-bold mb-1">In Progress</span>
                <span className="font-body text-xs text-on-surface-variant">Drop-off: 4:30 PM</span>
              </div>
            </div>
            {/* List Item 3 */}
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-low transition-colors group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-headline font-bold">
                            V
                        </div>
                <div>
                  <p className="font-body font-semibold text-on-surface">VIP Corporate (Acme Corp)</p>
                  <p className="font-body text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]" data-icon="car_rental">car_rental</span>
                                Convoy (3 Vehicles)
                            </p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <span className="inline-block px-2 py-1 rounded bg-surface-variant text-on-surface-variant font-label text-[10px] uppercase tracking-wider font-bold mb-1">Scheduled</span>
                <span className="font-body text-xs text-on-surface-variant">Start: 6:00 PM</span>
              </div>
            </div>
          </div>
          <button className="w-full mt-4 py-3 bg-surface-container text-on-surface font-label text-xs uppercase tracking-widest rounded-lg hover:bg-surface-container-high transition-colors">
                View All Assignments
            </button>
        </section>
      </main>
      <MobileTabBar />
    </div>
  )
}
