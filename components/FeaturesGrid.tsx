
import React from 'react';

const FeaturesGrid: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-48">
      <div className="mb-16">
        <span className="text-indigo-400 text-sm font-medium px-3 py-1 bg-indigo-400/10 rounded-full border border-indigo-400/20">Product capabilities</span>
        <h2 className="text-4xl md:text-5xl font-medium mt-6">Powerful features, built-in.</h2>
        <div className="flex items-center justify-between mt-4">
          <p className="text-zinc-400 max-w-xl">Modern workflows that help your team ship faster and more reliably.</p>
          <a href="#" className="text-sm font-medium text-zinc-300 hover:text-white flex items-center gap-1">
            Learn More <span className="text-xs">↘</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Feature 1: Pipelines */}
        <div className="glass-card rounded-3xl p-8 flex flex-col gap-6 group hover:border-white/20 transition-all">
          <div>
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-6 border border-indigo-500/20 text-indigo-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Faster continuous delivery pipelines</h3>
            <p className="text-zinc-400 text-sm">Share editable scripts and work together in real time, enabling automated scaling.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-zinc-900/50 rounded-xl p-4 flex-1 border border-white/5">
              <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Resolved incidents</p>
              <p className="text-xl font-bold text-red-400">-23%</p>
            </div>
            <div className="bg-zinc-900/50 rounded-xl p-4 flex-1 border border-white/5">
              <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Median deploy time</p>
              <p className="text-xl font-bold">2m 18s</p>
            </div>
            <div className="bg-zinc-900/50 rounded-xl p-4 flex-1 border border-white/5">
              <p className="text-[10px] uppercase text-zinc-500 font-bold mb-1">Rollback duration</p>
              <p className="text-xl font-bold text-emerald-400">&lt; 30s</p>
            </div>
          </div>

          <img 
            src="/terminal.png" 
            alt="Terminal" 
            className="w-full h-40 object-cover rounded-xl border border-white/5"
          />
        </div>

        {/* Feature 2: Actionable Insights */}
        <div className="glass-card rounded-3xl p-8 flex flex-col gap-6 group hover:border-white/20 transition-all">
          <div>
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20 text-emerald-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Actionable insights dashboard</h3>
            <p className="text-zinc-400 text-sm">Track live collaboration, who's on-call and open incidents in real time, all in one dashboard.</p>
          </div>

          <div className="bg-black/40 rounded-2xl border border-white/5 flex-1 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs text-zinc-500 pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                 <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7.53 6.47a1 1 0 011.41-1.41 3 3 0 004.24 0 1 1 0 111.41 1.41 5 5 0 01-7.06 0z" /></svg>
                 Service Activity
              </div>
              <span>5 members</span>
            </div>
            
            {[
              { name: 'Jordan Smith', role: 'Payments • SRE', status: 'On-call', color: 'bg-indigo-500' },
              { name: 'Avery Lee', role: 'Checkout • Backend', status: 'Active', color: 'bg-emerald-500' },
              { name: 'Devon Tran', role: 'Observability • Lead', status: 'Active', color: 'bg-orange-500' },
              { name: 'Riley Kim', role: 'Infra • Platform', status: 'Focusing', color: 'bg-purple-500' }
            ].map((member, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 ${member.color} rounded-full flex items-center justify-center text-[10px] font-bold`}>{member.name[0]}{member.name.split(' ')[1][0]}</div>
                  <div>
                    <p className="text-xs font-bold">{member.name}</p>
                    <p className="text-[10px] text-zinc-500">{member.role}</p>
                  </div>
                </div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full border border-white/10 ${member.status === 'On-call' ? 'text-indigo-400 bg-indigo-400/10' : 'text-zinc-400 bg-zinc-400/5'}`}>
                  {member.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature 3: Security */}
        <div className="glass-card rounded-3xl p-8 flex flex-col gap-6 group hover:border-white/20 transition-all">
          <div>
            <div className="w-10 h-10 bg-sky-500/10 rounded-xl flex items-center justify-center mb-6 border border-sky-500/20 text-sky-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Enterprise-grade security</h3>
            <p className="text-zinc-400 text-sm">Enforce least privilege, detect access, automate user lifecycle to reduce attacks.</p>
          </div>

          <div className="bg-black/40 rounded-2xl border border-white/5 p-6 flex-1">
             <div className="space-y-3 mb-6">
               {['SSO, SAML and SCIM provisioning', 'Tamper resistant audit logs', 'Privileged access reviews'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 text-xs text-zinc-400">
                   <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                     <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                   </div>
                   {item}
                 </div>
               ))}
             </div>
             
             <div className="space-y-4 pt-4 border-t border-white/5">
                <div>
                   <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                     <span>MFA adoption</span>
                     <span>72%</span>
                   </div>
                   <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                     <div className="h-full w-[72%] bg-indigo-500" />
                   </div>
                </div>
                <div>
                   <div className="flex justify-between text-[10px] text-zinc-500 mb-1">
                     <span>Automated deprovisioning</span>
                     <span>61%</span>
                   </div>
                   <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                     <div className="h-full w-[61%] bg-purple-500" />
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Feature 4: Integrations */}
        <div className="glass-card rounded-3xl p-8 flex flex-col gap-6 group hover:border-white/20 transition-all overflow-hidden relative">
          <div>
            <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center mb-6 border border-orange-500/20 text-orange-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 4a2 2 0 114 0v1a2 2 0 11-4 0V4zM4 11a2 2 0 110 4h1a2 2 0 110-4H4zm19 4a2 2 0 11-4 0v-1a2 2 0 114 0v1zM4 7v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2z" /></svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Integrations and connection hub</h3>
            <p className="text-zinc-400 text-sm">Connect CI and cloud in minutes to trigger cross-tool workflows automatically.</p>
          </div>

          <div className="relative h-64 flex items-center justify-center">
            {/* Connection Visual */}
            <img 
              src="/logos.png" 
              alt="Integrations" 
              className="absolute inset-0 w-full h-full object-contain p-12 opacity-80" 
            />

            <div className="absolute bottom-4 left-4 bg-zinc-900/80 p-2 rounded-lg border border-white/10 flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 font-bold uppercase">Connected apps</span>
              <span className="text-sm font-bold">20+</span>
            </div>
             <div className="absolute bottom-4 right-4 bg-zinc-900/80 p-2 rounded-lg border border-white/10 flex flex-col items-center">
              <span className="text-[8px] text-zinc-500 font-bold uppercase">Automated tasks</span>
              <span className="text-sm font-bold text-indigo-400">+48%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
