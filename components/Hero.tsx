export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-slate-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-white/50 to-transparent"></div>
      
      <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-20 md:py-28 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-xs sm:text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Built for Hong Kong Schools
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 leading-tight px-2">
          Save Teachers{' '}
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            10+ Hours
          </span>{' '}
          Every Week
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8 px-4">
          AI automation for schools. Instant grading, auto-reports, parent updates — all with one click.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
          <a
            href="#demos"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
          >
            See Live Demos
          </a>
          <a
            href="mailto:info@lsistream.ai?subject=School%20Automation%20Demo"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white hover:bg-slate-50 text-slate-900 font-semibold rounded-xl border border-slate-300 transition-all duration-300"
          >
            Book a Demo
          </a>
        </div>
        
        <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto px-4">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">100+</div>
            <div className="text-xs sm:text-sm text-slate-500">Schools</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">9,000+</div>
            <div className="text-xs sm:text-sm text-slate-500">Students</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">10+</div>
            <div className="text-xs sm:text-sm text-slate-500">Years</div>
          </div>
        </div>
      </div>
    </section>
  );
}
