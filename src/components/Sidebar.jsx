import { Rocket, Satellite, Activity, Image as ImageIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const NavItem = ({ icon: Icon, label, active = false }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-4 px-3 py-2 lg:px-4 lg:py-3 cursor-pointer rounded-xl transition-all duration-300 ${
      active ? "text-cyan-400 bg-white/10 shadow-[0_0_15px_rgba(34,211,238,0.1)]" : "text-slate-400 hover:text-white"
    }`}
  >
    <Icon size={20} className={active ? "animate-pulse" : ""} />
    <span className="text-[10px] lg:text-sm font-medium uppercase lg:capitalize tracking-wider lg:tracking-normal">
      {label}
    </span>
  </motion.div>
);

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="fixed bottom-0 left-0 w-full h-auto lg:relative lg:w-64 lg:h-[calc(100vh-2rem)] 
                      glass-panel m-0 lg:m-4 flex flex-row lg:flex-col justify-between p-2 lg:p-4 
                      z-50 border-t lg:border-t-0 border-white/10 lg:rounded-2xl">
      
      <div className="flex flex-row lg:flex-col w-full items-center lg:items-stretch justify-around lg:justify-start gap-2">
        
        <div className="hidden lg:flex items-center gap-3 px-4 py-8 border-b border-white/5 mb-4">
          <Rocket className="text-cyan-400" />
          <h1 className="text-xl font-bold text-white tracking-tighter">
            Stellar<span className="text-cyan-400">Dash</span>
          </h1>
        </div>

        <nav className="flex flex-row lg:flex-col w-full justify-around lg:justify-start lg:space-y-2 gap-1">
          <div className="flex-1 lg:flex-none" onClick={() => setActiveTab('telemetria')}>
            <NavItem icon={Activity} label="Telemetría" active={activeTab === 'telemetria'} />
          </div>
          <div className="flex-1 lg:flex-none" onClick={() => setActiveTab('galeria')}>
            <NavItem icon={ImageIcon} label="Galería" active={activeTab === 'galeria'} />
          </div>
          <div className="flex-1 lg:flex-none" onClick={() => setActiveTab('rastreo')}>
            <NavItem icon={Satellite} label="Rastreo" active={activeTab === 'rastreo'} />
          </div>
        </nav>
      </div>

      <div className="hidden lg:block p-4 border-t border-white/5">
        <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 uppercase tracking-widest">
          <span>Core v.2.4</span>
          <span className="text-cyan-500/50">Secure</span>
        </div>
      </div>
    </aside>
  );
}