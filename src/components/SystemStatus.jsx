import { motion } from 'framer-motion';
import { Zap, Droplets, Wind } from 'lucide-react';

const StatusItem = ({ icon: Icon, label, value, colorHex }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] uppercase tracking-tighter font-bold">
      <div className="flex items-center gap-1 text-slate-400">
        <Icon size={12} />
        {label}
      </div>
      <span style={{ color: colorHex }}>{value}%</span>
    </div>
    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ backgroundColor: colorHex }}
        className="h-full shadow-[0_0_10px_rgba(255,255,255,0.2)]"
      />
    </div>
  </div>
);

export default function SystemStatus() {
  return (
    <div className="glass-panel p-6">
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-6">
        Estado de Sistemas
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatusItem icon={Zap} label="Energía" value={87} colorHex="#facc15" />
        <StatusItem icon={Droplets} label="Combustible" value={42} colorHex="#22d3ee" />
        <StatusItem icon={Wind} label="Oxígeno" value={98} colorHex="#4ade80" />
      </div>
    </div>
  );
}