import AdminSideNav from '../components/AdminSideNav'

export default function VehicleEditor() {
  return (
    <div className="flex bg-background min-h-screen text-on-background selection:bg-primary-container selection:text-on-primary-container">
      <AdminSideNav />
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-72 flex flex-col min-h-screen bg-surface relative">
        {/* Header */}
        <header className="px-8 py-10 md:py-16 sticky top-0 bg-surface/90 backdrop-blur-md z-30">
          <div className="max-w-4xl mx-auto flex justify-between items-end">
            <div>
              <h2 className="font-headline text-3xl md:text-5xl text-on-surface tracking-tight mb-2">Curate Acquisition</h2>
              <p className="font-body text-on-surface-variant text-sm md:text-base max-w-lg">Catalog a new addition to the active fleet. Ensure all metadata is accurate for archival and operational tracking.</p>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="px-6 py-2.5 rounded-full bg-surface-container-high text-primary font-label text-xs font-semibold hover:bg-surface-variant transition-colors">Save Draft</button>
              <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">publish</span>
                Publish to Fleet
              </button>
            </div>
          </div>
        </header>
        {/* Form Layout (Bento Grid inspired) */}
        <div className="px-4 md:px-8 pb-20 flex-1 max-w-4xl mx-auto w-full relative z-10">
          <form className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Section: Media Uploader */}
            <div className="md:col-span-12 surface-shift-1 rounded-xl p-8 modal-shadow flex flex-col gap-6">
              <div>
                <h3 className="font-headline text-xl text-on-surface">Visual Documentation</h3>
                <p className="font-body text-xs text-on-surface-variant mt-1">High-resolution primary asset for display.</p>
              </div>
              <div className="border border-dashed border-outline-variant/30 rounded-lg h-64 flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-variant/20 transition-colors cursor-pointer group relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-50 group-hover:opacity-75 transition-opacity">
                  <img className="object-cover w-full h-full" data-alt="A blurred, abstract background featuring sleek, reflective curves and metallic surfaces, suggestive of a high-end luxury vehicle in a studio environment. The color palette is cool greys and deep blues, creating a pristine, high-tech, and clinical aesthetic typical of premium automotive showrooms." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJIu6m6qMjnekq8N1TAP0HWe7cHoSU4Sq6S79RFC5YzzR5O4Kr52JCet7pFD8bxick0KhE_bzeVZVbF04c4CznBAcBKToZ3BhEgh-0W9TkeS0BcKOVJ-uCLb6eVpWeQnVzsuEe05MW1H0beUJqRcwyg0RR0Nt-BrfkqLt8NVCXR7-S1IZo027WYOAnG2614E_Jc4Pups1njl7FxmvtiY0ONzKQpJt1hZy0QEXbgClm0QjJhY-t8xcfMA" alt="" />
                </div>
                <div className="z-10 flex flex-col items-center bg-surface/80 p-6 rounded-lg backdrop-blur-sm">
                  <span className="material-symbols-outlined text-4xl text-primary mb-3">add_photo_alternate</span>
                  <p className="font-label text-sm font-semibold text-on-surface mb-1">Upload Primary Image</p>
                  <p className="font-body text-xs text-on-surface-variant text-center max-w-xs">Drag and drop or click to select. Ensure studio lighting context. Max 10MB.</p>
                </div>
              </div>
            </div>
            {/* Section: Core Identity */}
            <div className="md:col-span-8 surface-shift-1 rounded-xl p-8 modal-shadow flex flex-col gap-6">
              <div>
                <h3 className="font-headline text-xl text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary">fingerprint</span>
                  Core Identity
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Manufacturer</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="e.g., Porsche" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Model Designation</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="e.g., 911 GT3 RS" type="text" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Model Year</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="YYYY" type="text" />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider flex justify-between">
                    Vehicle Identification (VIN)
                    <span className="text-tertiary font-normal">Required</span>
                  </label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden flex items-center pr-4">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline font-mono" placeholder="17-character sequence" type="text" />
                    <span className="material-symbols-outlined text-outline text-sm">barcode_scanner</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Section: Operational Details */}
            <div className="md:col-span-4 surface-shift-1 rounded-xl p-8 modal-shadow flex flex-col gap-6">
              <div>
                <h3 className="font-headline text-xl text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">sell</span>
                  Valuation
                </h3>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Daily Rate (USD)</label>
                <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden flex items-center pl-4">
                  <span className="font-label font-semibold text-on-surface-variant">$</span>
                  <input className="w-full bg-transparent border-none py-3 px-2 font-body text-lg text-on-surface focus:ring-0 placeholder-outline" placeholder="1250" type="number" />
                </div>
              </div>
              <div className="space-y-2 mt-auto">
                <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Location Assignment</label>
                <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden">
                  <select className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 appearance-none">
                    <option>The Vault - Beverly Hills</option>
                    <option>The Hangar - Miami</option>
                    <option>The Reserve - Manhattan</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-3 text-outline pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>
            {/* Section: Technical Specifications */}
            <div className="md:col-span-12 surface-shift-2 rounded-xl p-8 flex flex-col gap-6 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-x-1/4 translate-y-1/4">
                <span className="material-symbols-outlined" data-icon="speed" style={{ fontSize: "300px" }}>speed</span>
              </div>
              <div className="relative z-10">
                <h3 className="font-headline text-xl text-on-surface">Performance Metrics</h3>
                <p className="font-body text-xs text-on-surface-variant mt-1">Key figures for client consultation.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">0-60 MPH (Sec)</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden flex items-center pr-4">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="2.8" step="0.1" type="number" />
                    <span className="font-label text-xs text-outline">s</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Top Speed</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden flex items-center pr-4">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="198" type="number" />
                    <span className="font-label text-xs text-outline">mph</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs font-semibold text-on-surface uppercase tracking-wider">Estimated Range</label>
                  <div className="relative input-ghost rounded-lg bg-surface-container-lowest overflow-hidden flex items-center pr-4">
                    <input className="w-full bg-transparent border-none py-3 px-4 font-body text-sm text-on-surface focus:ring-0 placeholder-outline" placeholder="320" type="number" />
                    <span className="font-label text-xs text-outline">mi</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Mobile Actions (Hidden on Desktop) */}
            <div className="md:hidden col-span-1 flex gap-4 mt-4">
              <button className="flex-1 py-4 rounded-lg bg-surface-container-high text-primary font-label text-sm font-semibold" type="button">Save Draft</button>
              <button className="flex-1 py-4 rounded-lg bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-sm font-semibold" type="button">Publish</button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
