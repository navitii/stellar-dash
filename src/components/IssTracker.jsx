import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Satellite, Navigation, Wind, Globe } from 'lucide-react';

export default function IssTracker() {
  const [position, setPosition] = useState({ lat: 0, lon: 0, alt: 0, vel: 0 });
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0, lat: 0, lon: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const lon = (x * 360 / 100) - 180;
    const lat = 90 - (y * 180 / 100);
    
    setMousePos({ x, y, lat: lat.toFixed(2), lon: lon.toFixed(2) });
  };

  useEffect(() => {
    const fetchISS = async () => {
      try {
        const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
        const data = await res.json();
        
        setPosition({
          lat: data.latitude.toFixed(4),
          lon: data.longitude.toFixed(4),
          alt: data.altitude.toFixed(2),
          vel: data.velocity.toFixed(2)
        });
        const x = ((data.longitude + 180) * 100) / 360;
        const y = ((90 - data.latitude) * 100) / 180;
        setCoords({ x, y });
      } catch (e) {
        console.error("Error rastreando ISS:", e);
      }
    };

    fetchISS();
    const interval = setInterval(fetchISS, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 glass-panel p-4 relative h-[500px] overflow-hidden bg-slate-950/50" onMouseMove={handleMouseMove}>
        <div className="absolute top-4 left-4 z-10">
          <h3 className="text-xs font-bold text-cyan-500 uppercase tracking-widest flex items-center gap-2">
            <Globe size={14} className="animate-spin-slow" /> Proyección Mercator
          </h3>
        </div>

        <div className="absolute inset-0 pointer-events-none z-30">
            <div className="absolute h-full w-[1px] bg-cyan-500/20" style={{ left: `${mousePos.x}%` }} />
            <div className="absolute w-full h-[1px] bg-cyan-500/20" style={{ top: `${mousePos.y}%` }} />
            <div 
            className="absolute p-2 bg-slate-900/80 border border-cyan-500/30 text-[9px] font-mono text-cyan-400 rounded"
            style={{ left: `${mousePos.x + 2}%`, top: `${mousePos.y + 2}%` }}
            >
                TARGET_LOCK: {mousePos.lat}, {mousePos.lon}
            </div>
        </div>

        <div className="absolute inset-0 opacity-20 grayscale invert">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" 
            className="w-full h-full object-fill p-10"
            alt="World Map"
          />
        </div>

        <motion.div
          animate={{ x: `${coords.x}%`, y: `${coords.y}%` }}
          transition={{ duration: 2, ease: "linear" }}
          className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="relative">
             <div className="absolute inset-0 w-8 h-8 bg-cyan-500 rounded-full animate-ping opacity-20" />
             <Satellite size={32} className="text-cyan-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
          </div>
        </motion.div>
      </div>

      <div className="space-y-6">
        <div className="glass-panel p-6 border-l-4 border-l-cyan-500">
          <p className="text-slate-500 text-[10px] uppercase font-bold mb-4">Coordenadas Actuales</p>
          <div className="space-y-4 font-mono">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">LAT:</span>
              <span className="text-white">{position.lat}°</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400">LON:</span>
              <span className="text-white">{position.lon}°</span>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
              <Navigation size={20} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Velocidad</p>
              <p className="text-xl font-bold">{Number(position.vel).toLocaleString()} <span className="text-xs font-normal">km/h</span></p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
              <Wind size={20} />
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Altitud</p>
              <p className="text-xl font-bold">{position.alt} <span className="text-xs font-normal">km</span></p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-4 bg-cyan-500/5 border border-cyan-500/20">
          <p className="text-[10px] text-cyan-400 font-bold uppercase mb-2">Estado de Señal</p>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`h-1 flex-1 rounded-full ${i < 4 ? 'bg-cyan-500 shadow-[0_0_5px_cyan]' : 'bg-slate-700'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}