import AdminSideNav from '../components/AdminSideNav'

export default function ControlCenter() {
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex">
      <AdminSideNav />
      {/* Main Content Area */}
      <main className="ml-72 flex-1 p-10 max-w-[1600px] mx-auto">
        <header className="mb-12 flex justify-between items-end border-b border-outline-variant/15 pb-6">
          <div>
            <h1 className="font-headline text-4xl font-bold tracking-tight text-on-surface">Command Center</h1>
            <p className="font-body text-sm text-on-surface-variant mt-2 max-w-xl">Real-time telemetry and archival status of the Alexandria fleet. Information density prioritized for operational efficiency.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-label text-xs text-on-surface-variant uppercase tracking-widest">System Status</p>
              <p className="font-body text-sm font-semibold text-tertiary flex items-center gap-2 justify-end">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
                Optimal
              </p>
            </div>
          </div>
        </header>
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-8">
          {/* 1. Fleet Status (Quick Stats) - Spans 4 columns */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            {/* Stat Card 1 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/15 flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300">
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Total Assets</p>
                <p className="font-headline text-3xl font-bold text-on-surface" id="stat-total">1,248</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary group-hover:bg-primary-container transition-colors">
                <span className="material-symbols-outlined">directions_car</span>
              </div>
            </div>
            {/* Stat Card 2 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/15 flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300">
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">Available</p>
                <p className="font-headline text-3xl font-bold text-on-surface" id="stat-avail">412</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-tertiary group-hover:bg-tertiary-container transition-colors">
                <span className="material-symbols-outlined">check_circle</span>
              </div>
            </div>
            {/* Stat Card 3 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/15 flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300">
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-1">In Transit</p>
                <p className="font-headline text-3xl font-bold text-on-surface" id="stat-transit">785</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary group-hover:bg-primary-container transition-colors">
                <span className="material-symbols-outlined">route</span>
              </div>
            </div>
            {/* Stat Card 4 */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/15 flex items-center justify-between group hover:bg-surface-container-low transition-colors duration-300">
              <div>
                <p className="font-label text-xs uppercase tracking-widest text-error mb-1">Maintenance</p>
                <p className="font-headline text-3xl font-bold text-error" id="stat-maint">51</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-error">
                <span className="material-symbols-outlined">build</span>
              </div>
            </div>
          </div>
          {/* 2. Live Tracking Map - Spans 8 columns */}
          <div className="col-span-12 lg:col-span-8 bg-inverse-surface rounded-xl overflow-hidden relative shadow-[0_20px_40px_-10px_rgba(27,28,29,0.15)] h-[500px]">
            <div className="absolute inset-0 opacity-80" data-alt="A stylized, high-contrast dark mode map projection of Europe. The map is minimalist, primarily using deep blacks and muted dark greys for landmasses, with subtle glowing blue grid lines indicating geospatial data. Rendered in a sleek, digital interface style." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRmWncivdBsWEb8Dsr8wzdxUkHPswCmP4j6Xw7wNC8qMDap1ODDvbTyQ1Kww8w7HdcXtcV4vfXzGWnLPbRjQSDT1poLwQlscB2Gu10-TBDh_O3wRK1Vdc8SAiEAnpdLZNOQPx702K8Lvhn4gFVZ7huUcQP9O2qMbnTsyFZJ4DAKAjzJt1pqYpGKokIKr6mSF97uC-8UDPF9Rhzi-vxL6ZTmV4PxbnxNVi7lniR2CZVIwP8Eur0LQhNCA')" }}></div>
            {/* Map Overlay Elements */}
            <div className="absolute top-6 left-6 z-10 bg-inverse-on-surface/10 backdrop-blur-md p-4 rounded-lg border border-outline-variant/20">
              <h3 className="font-label text-xs uppercase tracking-widest text-inverse-on-surface mb-2">Live Telemetry</h3>
              <div className="flex items-center gap-2 text-inverse-primary font-body text-sm">
                <span className="w-2 h-2 rounded-full bg-inverse-primary animate-pulse"></span>
                Tracking 785 Active Units
              </div>
            </div>
            {/* Simulated Map Markers */}
            <div className="absolute top-[30%] left-[40%] group">
              <div className="w-3 h-3 bg-inverse-primary rounded-full relative z-10 shadow-[0_0_10px_rgba(177,197,255,0.8)]"></div>
              <div className="absolute inset-0 bg-inverse-primary rounded-full map-pulse"></div>
              <div className="absolute top-4 left-4 bg-inverse-surface/90 backdrop-blur-sm border border-outline-variant/20 p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                <p className="font-label text-[10px] text-inverse-on-surface uppercase">Asset: AX-772</p>
                <p className="font-body text-xs text-inverse-primary">48.8566° N, 2.3522° E</p>
              </div>
            </div>
            <div className="absolute top-[60%] left-[65%] group">
              <div className="w-3 h-3 bg-tertiary-fixed-dim rounded-full relative z-10 shadow-[0_0_10px_rgba(220,198,97,0.8)]"></div>
              <div className="absolute inset-0 bg-tertiary-fixed-dim rounded-full map-pulse" style={{ animationDelay: "0.5s" }}></div>
              <div className="absolute top-4 left-4 bg-inverse-surface/90 backdrop-blur-sm border border-outline-variant/20 p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                <p className="font-label text-[10px] text-inverse-on-surface uppercase">Asset: AX-109 (Idle)</p>
                <p className="font-body text-xs text-tertiary-fixed-dim">45.4642° N, 9.1900° E</p>
              </div>
            </div>
          </div>
          {/* 3. User Management Table - Spans 8 columns */}
          <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/15 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/15 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-headline text-xl font-bold text-on-surface">Active Assignments</h3>
              <button className="text-primary hover:text-primary-container text-sm font-label font-semibold flex items-center gap-1">
                View Archive <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low font-label text-xs uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/15">
                    <th className="p-4 font-semibold">Client</th>
                    <th className="p-4 font-semibold">Vehicle</th>
                    <th className="p-4 font-semibold">Location</th>
                    <th className="p-4 font-semibold">Duration</th>
                    <th className="p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="font-body text-sm" id="user-table-body">
                  <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img className="w-8 h-8 rounded-full object-cover" data-alt="Close up portrait of an elegant business professional. Shot in a light-mode studio setting with soft, diffused white lighting, conveying trust and premium service." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXrZuMhYGyh6BEGliNWUUXMko3XvNJ-ON8dF9fPQ2j3YROzu3EPNyjH-cWgbdSymN94BKgLmkJ8VL33xMi06OIaN8V2r37ZImtIhmR-673ooiTCQiXGdi8AWnUzgaRlFPl3oVRMNOYixk520zCL-3QetpjDH_u-Sw4bCi75SCGDdx2Krm8vKp8tkZoael1puT1nrSlJzzgGv6vNp124d7eNnDl-J97M2bnalXsMq7mUhJUU7Rf3gUudg" alt="" />
                      <span className="font-medium text-on-surface">Eleanor Vance</span>
                    </td>
                    <td className="p-4 text-on-surface-variant">Phantom VIII (AX-22)</td>
                    <td className="p-4 text-on-surface-variant">London, UK</td>
                    <td className="p-4 text-on-surface-variant">48h Remaining</td>
                    <td className="p-4"><span className="px-2 py-1 bg-primary-container/20 text-primary rounded text-xs font-label font-semibold">In Progress</span></td>
                  </tr>
                  <tr className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center font-headline text-on-surface-variant">M</div>
                      <span className="font-medium text-on-surface">Marcus Thorne</span>
                    </td>
                    <td className="p-4 text-on-surface-variant">911 GT3 (AX-89)</td>
                    <td className="p-4 text-on-surface-variant">Munich, DE</td>
                    <td className="p-4 text-on-surface-variant">6h Remaining</td>
                    <td className="p-4"><span className="px-2 py-1 bg-tertiary-container/20 text-tertiary rounded text-xs font-label font-semibold">Returning</span></td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center font-headline text-on-surface-variant">S</div>
                      <span className="font-medium text-on-surface">Sarah Jenkins</span>
                    </td>
                    <td className="p-4 text-on-surface-variant">Range Rover SV (AX-11)</td>
                    <td className="p-4 text-on-surface-variant">Zurich, CH</td>
                    <td className="p-4 text-on-surface-variant">120h Remaining</td>
                    <td className="p-4"><span className="px-2 py-1 bg-primary-container/20 text-primary rounded text-xs font-label font-semibold">In Progress</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* 4. Alerts/Notifications - Spans 4 columns */}
          <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/15 flex flex-col h-full max-h-[400px]">
            <div className="p-6 border-b border-outline-variant/15 bg-surface-container-low/50 flex justify-between items-center">
              <h3 className="font-headline text-lg font-bold text-on-surface">Live Alerts</h3>
              <span className="material-symbols-outlined text-on-surface-variant text-sm">notifications_active</span>
            </div>
            <div className="p-6 flex-1 overflow-y-auto space-y-4" id="alert-feed">
              {/* Alert Item 1 */}
              <div className="flex gap-4 p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
                <div className="mt-1 text-error">
                  <span className="material-symbols-outlined text-xl">warning</span>
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-error mb-1">Maintenance Req.</p>
                  <p className="font-body text-sm text-on-surface mb-1">AX-55 (G-Wagon) reported abnormal tire pressure.</p>
                  <p className="font-body text-xs text-on-surface-variant">2 mins ago • Geneva</p>
                </div>
              </div>
              {/* Alert Item 2 */}
              <div className="flex gap-4 p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
                <div className="mt-1 text-primary">
                  <span className="material-symbols-outlined text-xl">login</span>
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-primary mb-1">Asset Return</p>
                  <p className="font-body text-sm text-on-surface mb-1">AX-89 secured at Munich depot. Inspection pending.</p>
                  <p className="font-body text-xs text-on-surface-variant">14 mins ago • Munich</p>
                </div>
              </div>
              {/* Alert Item 3 */}
              <div className="flex gap-4 p-3 rounded-lg hover:bg-surface-container-low transition-colors group">
                <div className="mt-1 text-tertiary">
                  <span className="material-symbols-outlined text-xl">info</span>
                </div>
                <div>
                  <p className="font-label text-xs uppercase tracking-widest text-tertiary mb-1">Schedule Delay</p>
                  <p className="font-body text-sm text-on-surface mb-1">Client handover for AX-12 delayed by 30 mins.</p>
                  <p className="font-body text-xs text-on-surface-variant">1 hr ago • Paris</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
