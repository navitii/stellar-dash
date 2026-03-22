import { motion } from 'framer-motion';

export default function StarRadar() {
  return (
    <div className="glass-panel p-6 mt-6 relative overflow-hidden h-48">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400">Escaneo de Proximidad</h3>
        <span className="text-[10px] font-mono text-cyan-500 animate-pulse">Sectores 7G - 9Z activos</span>
      </div>
      
      <div className="relative h-24 w-full border-b border-white/10 flex items-end justify-around">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${Math.random() * 100}%` }}
            transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse', delay: i * 0.1 }}
            className="w-1 bg-cyan-500/30 rounded-t-full"
          />
        ))}
        
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="absolute inset-0 m-auto w-32 h-32 border border-cyan-500/20 rounded-full"
        />
      </div>
    </div>
  );
}