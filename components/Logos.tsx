
import React from 'react';

const LogoItem: React.FC<{ name: string; icon: string }> = ({ name, icon }) => (
  <div className="flex items-center gap-2 text-zinc-500 grayscale hover:grayscale-0 hover:text-white transition-all duration-300">
    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
      {icon}
    </div>
    <span className="font-bold text-lg tracking-tight">{name}</span>
  </div>
);

const Logos: React.FC = () => {
  return (
    <section className="py-20 flex flex-col items-center">
      <p className="text-zinc-500 text-sm font-medium mb-10">Trusted by teams that value uptime</p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
        <LogoItem name="velocity" icon="V" />
        <LogoItem name="goldline" icon="G" />
        <LogoItem name="ASGARDIA" icon="A" />
        <LogoItem name="acme" icon="A" />
        <LogoItem name="kanba" icon="K" />
      </div>
    </section>
  );
};

export default Logos;
