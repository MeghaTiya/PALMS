"use client";

import { useState } from "react";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("notes");

  return (
    <div className="w-full md:w-[400px] bg-slate-900 border-l border-slate-800 text-white flex flex-col h-full shadow-2xl shadow-black/50 z-10 transition-all duration-300">
      <div className="flex border-b border-slate-800 bg-slate-900/80 backdrop-blur-md p-2 gap-2">
        <button 
          onClick={() => setActiveTab("notes")} 
          className={`flex-1 py-2.5 px-2 text-sm font-semibold rounded-lg transition-all duration-300 ${activeTab === "notes" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`}
        >
          📝 Notes
        </button>
        <button 
          onClick={() => setActiveTab("chat")} 
          className={`flex-1 py-2.5 px-2 text-sm font-semibold rounded-lg transition-all duration-300 ${activeTab === "chat" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`}
        >
          💬 Chat
        </button>
        <button 
          onClick={() => setActiveTab("code")} 
          className={`flex-1 py-2.5 px-2 text-sm font-semibold rounded-lg transition-all duration-300 ${activeTab === "code" ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`}
        >
          💻 Code
        </button>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto bg-gradient-to-b from-slate-900 to-[#0f172a]">
        {activeTab === "notes" && (
          <div className="flex flex-col h-full opacity-100 transition-opacity duration-500 ease-in-out">
            <h2 className="text-2xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">Markdown Notes</h2>
            <textarea 
              className="flex-1 w-full bg-slate-800/50 text-slate-200 p-5 rounded-xl border border-slate-700/50 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-600 resize-none shadow-inner" 
              placeholder="Start typing your adaptive notes... Markdown is supported."
            />
          </div>
        )}
        
        {activeTab === "chat" && (
          <div className="flex flex-col h-full opacity-100 transition-opacity duration-500 ease-in-out">
            <h2 className="text-2xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">Live AI Chat</h2>
            <div className="flex-1 bg-slate-800/30 rounded-xl p-5 border border-slate-700/50 mb-4 flex flex-col gap-4 shadow-inner overflow-y-auto">
              <div className="self-start bg-slate-800 text-slate-300 py-2 px-4 rounded-2xl rounded-tl-sm text-sm shadow-md max-w-[85%]">
                Hello! I am your cognitive engine. How can I assist your learning today?
              </div>
            </div>
            <div className="relative group">
              <input 
                type="text" 
                className="w-full bg-slate-800/80 text-white p-4 pr-12 rounded-xl border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-500 shadow-lg" 
                placeholder="Ask a question..." 
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg transition-colors shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                </svg>
              </button>
            </div>
          </div>
        )}
        
        {activeTab === "code" && (
          <div className="flex flex-col h-full opacity-100 transition-opacity duration-500 ease-in-out">
            <h2 className="text-2xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">Code Playground</h2>
            <div className="flex-1 bg-black/80 rounded-xl border border-slate-800 p-5 font-mono text-sm text-emerald-400 shadow-inner overflow-hidden flex flex-col">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <span className="ml-2 text-xs text-slate-500 font-sans">sandbox.js</span>
              </div>
              <p className="text-slate-500">{"// Write some code here"}</p>
              <p className="mt-2 text-indigo-300">function <span className="text-blue-300">solve</span>() {"{"}</p>
              <p className="ml-4 text-slate-500">{"// implement logic"}</p>
              <p className="ml-4 flex items-center gap-1">
                <span className="w-2 h-4 bg-emerald-400/80 animate-pulse inline-block"></span>
              </p>
              <p className="text-indigo-300">{"}"}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
