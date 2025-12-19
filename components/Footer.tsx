
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative pt-32 pb-20 px-6 flex flex-col items-center overflow-hidden">
      {/* Keyboard Graphic Background */}
      <div className="w-full max-w-4xl mb-20 relative select-none pointer-events-none">
        <img 
          src="/keyboard.png" 
          alt="Keyboard Shortcuts" 
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Shortcut your team's workflow.</h2>
        <p className="text-zinc-400 mb-10">Try Runlyx with a 14-day free trial</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.54 9.103 1.51 12.06 1.005 1.45 2.202 3.074 3.774 3.017 1.52-.06 2.09-.978 3.923-.978s2.346.978 3.955.946c1.637-.03 2.674-1.478 3.676-2.93 1.156-1.688 1.636-3.325 1.662-3.415-.037-.017-3.19-1.226-3.223-4.815-.028-2.992 2.457-4.426 2.564-4.493-1.403-2.046-3.553-2.276-4.317-2.326-2.015-.156-3.09 1.04-3.603 1.04zm-.507-2.324c1.107-1.336 1.854-3.19 1.65-5.044-1.587.064-3.504 1.054-4.64 2.383-1.02 1.185-1.91 3.08-1.67 4.887 1.768.136 3.553-.89 4.66-2.226z"/></svg>
            Download for Mac
          </button>
          <button className="flex items-center gap-3 bg-zinc-900 text-white border border-zinc-800 px-8 py-3 rounded-xl font-bold hover:bg-zinc-800 transition-all">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5.543l9-1.272v7.729H3V5.543zm10.125-1.43l10.875-1.536V12h-10.875V4.113zM3 12h9v7.728l-9-1.272V12zm10.125 0H24v10.424l-10.875-1.536V12z"/></svg>
            Download for Windows
          </button>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between w-full max-w-7xl text-zinc-500 text-xs">
           <div className="flex items-center gap-6 mb-6 md:mb-0">
             <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-sm rotate-45" />
                <span className="font-semibold text-sm tracking-tight text-white">Runlyx</span>
             </div>
             <span>© 2024 Runlyx Inc.</span>
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Service</a>
           </div>
           
           <div className="flex items-center gap-8">
             <a href="#" className="hover:text-white">X</a>
             <a href="#" className="hover:text-white">GitHub</a>
             <a href="#" className="hover:text-white">Discord</a>
             <a href="#" className="hover:text-white">LinkedIn</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
