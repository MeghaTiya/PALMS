"use client";

export default function VideoPlayer() {
  return (
    <div className="flex flex-col h-full w-full bg-black relative group rounded-2xl overflow-hidden shadow-2xl border border-slate-800/80">
      {/* Video Placeholder Container */}
      <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-slate-900 to-[#050b14]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-screen pointer-events-none"></div>
        
        {/* Play Button Overlay */}
        <button className="z-10 bg-indigo-600/80 hover:bg-indigo-500 text-white w-20 h-20 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110 shadow-[0_0_30px_rgba(79,70,229,0.5)]">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 ml-1">
            <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Cognitive overlay UI (simulating bounding boxes for OCR/visual tracking) */}
        <div className="absolute top-1/4 left-1/4 w-32 h-16 border-2 border-emerald-500/50 rounded-md bg-emerald-500/10 hidden group-hover:block transition-all duration-500">
          <span className="absolute -top-6 left-0 text-xs text-emerald-400 font-mono bg-emerald-950/80 px-2 py-1 rounded">Entity Det: "Equation"</span>
        </div>
      </div>

      {/* Control Bar Overlay */}
      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 pt-12 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-700/50 rounded-full mb-4 cursor-pointer overflow-hidden backdrop-blur-sm relative group/bar">
          <div className="h-full bg-indigo-500 w-1/3 rounded-full relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity"></div>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button className="hover:text-indigo-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <button className="hover:text-indigo-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              </button>
              <div className="w-20 h-1 bg-slate-700/50 rounded-full cursor-pointer overflow-hidden">
                <div className="h-full bg-indigo-400 w-3/4 rounded-full"></div>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-300 ml-2">12:34 / 45:00</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="text-xs font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md backdrop-blur-sm transition-colors border border-white/5">
              1.2x
            </button>
            <button className="hover:text-indigo-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
              </svg>
            </button>
            <button className="hover:text-indigo-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
