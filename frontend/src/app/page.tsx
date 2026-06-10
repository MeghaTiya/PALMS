import Sidebar from "./components/Sidebar";
import VideoPlayer from "./components/VideoPlayer";

export default function Home() {
  return (
    <main className="flex h-screen w-full bg-slate-950 text-slate-100 overflow-hidden font-sans selection:bg-indigo-500/30">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Background ambient light */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top Navigation */}
        <header className="h-16 border-b border-slate-800/60 bg-slate-900/40 backdrop-blur-xl flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="font-bold text-white tracking-tighter">P</span>
            </div>
            <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">PALMS</h1>
            <span className="ml-2 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">Alpha</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Courses</button>
            <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Analytics</button>
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden ml-2 cursor-pointer">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Video & Content Area */}
        <div className="flex-1 p-6 md:p-8 flex flex-col gap-6 z-10 overflow-y-auto custom-scrollbar">
          <div className="flex flex-col gap-2 mb-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Introduction to Contextual AI</h2>
            <p className="text-slate-400 max-w-2xl text-lg">Module 4 • Understand the fundamentals of building adaptive models for real-time systems.</p>
          </div>
          
          {/* Main Video Container */}
          <div className="w-full max-w-5xl aspect-video mx-auto">
            <VideoPlayer />
          </div>

          <div className="max-w-5xl mx-auto w-full mt-4 flex gap-4 text-sm">
            <div className="bg-slate-800/40 border border-slate-700/50 px-4 py-3 rounded-xl flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">Cognitive Engine Active</p>
                <p className="text-slate-400 text-xs mt-0.5">SLM tracking your attention and adapting context.</p>
              </div>
            </div>
            <div className="bg-slate-800/40 border border-slate-700/50 px-4 py-3 rounded-xl flex items-center gap-3 flex-1">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">Auto-Notes Sync</p>
                <p className="text-slate-400 text-xs mt-0.5">Capturing key concepts to Neo4j Knowledge Graph.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Split-Pane Sidebar */}
      <Sidebar />
      
    </main>
  );
}
