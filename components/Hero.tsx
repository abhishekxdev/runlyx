
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-64 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 top-0 left-0 w-full h-full">
        <img 
          src="/herobg.png" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030303]/40 to-[#030303]" />
      </div>

      {/* Content wrapper to ensure z-index above background */}
      <div className="relative z-10 flex flex-col items-center">

      {/* Dynamic Cursor Elements */}


      <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6">
        Ship faster. <span className="border-2 border-indigo-500/50 px-4 rounded-xl text-indigo-400">Build</span> smarter.
      </h1>
      
      <p className="max-w-2xl text-lg text-zinc-400 mb-10 leading-relaxed">
        Ship faster with reliable pipelines, actionable insights, and enterprise-grade controls - all in one platform.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.54 9.103 1.51 12.06 1.005 1.45 2.202 3.074 3.774 3.017 1.52-.06 2.09-.978 3.923-.978s2.346.978 3.955.946c1.637-.03 2.674-1.478 3.676-2.93 1.156-1.688 1.636-3.325 1.662-3.415-.037-.017-3.19-1.226-3.223-4.815-.028-2.992 2.457-4.426 2.564-4.493-1.403-2.046-3.553-2.276-4.317-2.326-2.015-.156-3.09 1.04-3.603 1.04zm-.507-2.324c1.107-1.336 1.854-3.19 1.65-5.044-1.587.064-3.504 1.054-4.64 2.383-1.02 1.185-1.91 3.08-1.67 4.887 1.768.136 3.553-.89 4.66-2.226z"/></svg>
          Download for Mac
        </button>
        <button className="flex items-center gap-3 bg-zinc-900 text-white border border-zinc-800 px-8 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5.543l9-1.272v7.729H3V5.543zm10.125-1.43l10.875-1.536V12h-10.875V4.113zM3 12h9v7.728l-9-1.272V12zm10.125 0H24v10.424l-10.875-1.536V12z"/></svg>
          Download for Windows
        </button>
      </div>
      
      <p className="mt-6 text-xs text-zinc-500 font-mono">
        v1.3.7 • macOS 13+ • Windows 11+
      </p>

      <div className="mt-16 relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <img 
          src="/terminal.png" 
          alt="Runlyx Terminal Interface" 
          className="relative rounded-xl shadow-2xl border border-zinc-800/50 w-full max-w-4xl"
        />
      </div>
      </div>
    </section>
  );
};

export default Hero;
