import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TelemetryChart from './components/TelemetryChart';
import NasaGallery from './components/NasaGallery';
import SystemStatus from './components/SystemStatus';
import EventLogs from './components/EventLogs';
import StarRadar from './components/StarRadar';
import NasaArchive from './components/NasaArchive';
import IssTracker from './components/IssTracker';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [activeTab, setActiveTab] = useState('telemetria');

  return (
    <div className="flex h-screen bg-space-900 text-slate-100 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-6 overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, filter: "brightness(2) blur(10px)" }}
            animate={{ opacity: 1, filter: "brightness(1) blur(0px)" }}
            exit={{ opacity: 0, x: 20, filter: "contrast(2) blur(5px)" }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
              <AnimatePresence mode="wait">
                {activeTab === 'telemetria' ? (
                  <motion.div
                    key="telemetria"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      filter: ["blur(10px) brightness(2)", "blur(0px) brightness(1)"] 
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    exit={{ opacity: 0, x: 10 }}
                  >
                    <header className="flex justify-between items-center mb-8">
                      <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500/80">Monitor de Sistema</h2>
                        <h1 className="text-3xl font-bold">Consola de Operaciones</h1>
                      </motion.div>

                      <div className="mobile-date flex gap-4">
                        <div className="glass-panel px-4 py-2 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-xs font-mono uppercase">En Línea</span>
                        </div>
                        <div className="glass-panel px-4 py-2 text-xs font-mono">
                          {new Date().toLocaleDateString()}
                        </div>
                      </div>
                    </header>

                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <TelemetryChart />
                      </motion.div>
                      
                      <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <NasaGallery />
                      </motion.div>
                    </section>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="lg:col-span-2"
                      >
                        <SystemStatus />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <EventLogs />
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <StarRadar />
                    </motion.div>
                  </motion.div> 
                ) : activeTab === 'galeria' ? (
                  <motion.div 
                    key="galeria"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      filter: ["blur(10px) brightness(2)", "blur(0px) brightness(1)"] 
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    exit={{ opacity: 0, y: -20 }}
                    className="max-w-7xl mx-auto"
                  >
                    <header className="mb-8">
                      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">Archivo Multimedia</h2>
                      <h1 className="text-3xl font-bold">Explorador Profundo</h1>
                    </header>
                    
                    <NasaArchive />
                  </motion.div>
                ) : activeTab === 'rastreo' ? (
                  <motion.div 
                    key="rastreo"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)" }}
                  >
                    <header className="mb-8">
                      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500">Live Satellite Feed</h2>
                      <h1 className="text-3xl font-bold tracking-tight">Rastreador ISS <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded ml-2 animate-pulse">LIVE</span></h1>
                    </header>
                    
                    <IssTracker />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="default"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)" }}
                  >
                    <header className="mb-8">
                      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500">Pagina no encontrada</h2>
                    </header>
                    
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}