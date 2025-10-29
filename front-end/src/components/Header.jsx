import React from "react";

const Header = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl mx-4 md:mx-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      
      <div className="relative flex flex-col items-center justify-center min-h-[650px] px-6 md:px-12 lg:px-20 py-16 text-center">
        {/* Trust Badge */}
        <div className="flex items-center gap-2 px-6 py-2 bg-emerald-500/10 backdrop-blur-sm border border-emerald-400/20 rounded-full mb-8">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
          <span className="text-emerald-100 text-sm font-medium">Trusted Healthcare Platform</span>
        </div>
        
        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
            Professional Healthcare
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
            Connect with certified medical professionals, schedule appointments seamlessly, and manage your healthcare journey with confidence.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 pt-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-slate-400">Certified Doctors</div>
            </div>
            <div className="w-px h-12 bg-slate-600"></div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">50k+</div>
              <div className="text-sm text-slate-400">Happy Patients</div>
            </div>
            <div className="w-px h-12 bg-slate-600"></div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-slate-400">Support Available</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <a 
              href="#speciality" 
              className="group flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-4 rounded-2xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 min-w-[200px]"
            >
              Book Appointment
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#speciality"
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-10 py-4 rounded-2xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300 min-w-[200px]"
            >
              View Specialities
            </a>
          </div>
        </div>

        {/* Professional Feature Cards */}
        <div className="absolute top-20 right-8 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 max-w-xs">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-white">
                <p className="font-semibold text-lg">Verified Doctors</p>
                <p className="text-sm text-white/70">100% Certified & Licensed</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-32 left-8 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 max-w-xs">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-white">
                <p className="font-semibold text-lg">Instant Booking</p>
                <p className="text-sm text-white/70">Schedule within minutes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
