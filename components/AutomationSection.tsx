
import React, { useState } from 'react';

const AutomationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    "Real-time collaboration",
    "Parameterized templates",
    "Safety and approvals",
    "Observability hooks",
    "Triggers and scheduling"
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <div className="mb-12">
        <span className="text-zinc-500 text-sm font-semibold px-3 py-1 bg-zinc-500/10 rounded-full border border-zinc-500/20">Feature Deep Dive</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-6">Automation playbooks</h2>
        <p className="text-zinc-400 mt-4">Build, test and run safe automations that turn alerts into fixes, not frantic rewrites.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
              activeTab === i 
                ? 'bg-white text-black border-white' 
                : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-2xl font-semibold">{tabs[activeTab]}</h3>
          <p className="text-zinc-400 leading-relaxed">
            Edit remediation scripts together in real time with live cursors, inline comments and versioned saves.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Everyone on call sees changes immediately so your team can author and run fixes together during an incident.
          </p>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all mt-4">
            Learn more
          </button>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
             <div className="bg-zinc-900/80 px-4 py-2 flex items-center gap-2 border-b border-white/5">
                <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                   <div className="w-2.5 h-2.5 rounded-full bg-orange-500/20 border border-orange-500/40" />
                   <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/40" />
                </div>
             </div>
             <div className="p-8 bg-zinc-950 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="flex">
                  <span className="text-zinc-700 mr-8 select-none">1</span>
                  <span className="text-zinc-500">// shared live script</span>
                </div>
                <div className="flex">
                  <span className="text-zinc-700 mr-8 select-none">2</span>
                  <span>
                    <span className="text-indigo-400">const</span> s = Runlyx.<span className="text-emerald-400">open</span>(<span className="text-zinc-300">"recover-workers"</span>);
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-700 mr-8 select-none">3</span>
                  <span className="text-zinc-800">|</span>
                </div>
                <div className="flex">
                  <span className="text-zinc-700 mr-8 select-none">4</span>
                  <span>
                    s.<span className="text-emerald-400">apply</span>(<span className="text-zinc-300">"restart-workers()"</span>, {'{'} user: <span className="text-zinc-300">"Jordan"</span> {'}'}); s.<span className="text-emerald-400">comment</span>(<span className="text-zinc-700">2</span>, <span className="text-zinc-300">"Check CPU before restart"</span>);
                  </span>
                </div>
                <div className="flex">
                  <span className="text-zinc-700 mr-8 select-none">5</span>
                  <span>
                    s.<span className="text-emerald-400">save</span>(<span className="text-zinc-300">"v1.2.3"</span>, <span className="text-zinc-300">"Add safety check"</span>);
                  </span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationSection;
