import { Rocket, Satellite, Activity, Image as ImageIcon, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const NavItem = ({ icon: Icon, label, active = false }) => (
  <motion.div
    whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.05)" }}
    className={`flex items-center gap-4 px-4 py-3 cursor-pointer rounded-xl transition-colors ${
      active ? "text-cyan-400 bg-white/10" : "text-slate-400 hover:text-white"
    }`}
  >
    <Icon size={22} />
    <span className="font-medium">{label}</span>
  </motion.div>
);

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 h-screen glass-panel m-4 flex flex-col justify-between p-4">
      <div>
        <div className="flex items-center gap-3 px-4 py-8">
          <Rocket className="text-cyan-400" />
          <h1 className="text-xl font-bold text-white">Stellar<span className="text-cyan-400">Dash</span></h1>
        </div>

        <nav className="space-y-2">
          <div onClick={() => setActiveTab('telemetria')}>
            <NavItem icon={Activity} label="Telemetría" active={activeTab === 'telemetria'} />
          </div>
          <div onClick={() => setActiveTab('galeria')}>
            <NavItem icon={ImageIcon} label="Galería NASA" active={activeTab === 'galeria'} />
          </div>
          <div onClick={() => setActiveTab('rastreo')}>
            <NavItem icon={Satellite} label="Rastreo ISS" active={activeTab === 'rastreo'} />
          </div>
        </nav>
      </div>
      {/* ... logout ... */}
    </aside>
  );
}