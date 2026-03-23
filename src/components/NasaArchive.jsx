import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, Download, X, Play } from 'lucide-react';

export default function NasaArchive() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const fetchArchive = async () => {
      try {
        const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=3TpRCJ8zsEzPIdfQxeMJ3Xl71gdfnytcUuymw2bd&count=9`);
        const data = await res.json();
        setItems(data);
      } catch (e) {
        console.error("Error en archivo:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchArchive();
  }, []);

  const getYouTubeEmbed = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&playlist=${match[2]}&loop=1` : url;
  };

  const handleDownload = (url) => {
    window.open(url, '_blank');
  };

  const MediaRenderer = ({ item, isModal = false }) => {
    if (item.media_type === 'video') {
      if (item.url.includes('youtube.com') || item.url.includes('youtu.be')) {
        return (
          <iframe 
            src={getYouTubeEmbed(item.url)}
            className={`w-full ${isModal ? 'h-[60vh]' : 'h-48'} object-cover pointer-events-none`}
            allow="autoplay; encrypted-media"
            frameBorder="0"
          />
        );
      }
      return (
        <video 
          src={item.url} 
          muted loop autoPlay playsInline
          className={`w-full ${isModal ? 'max-h-[70vh]' : 'h-auto'} object-cover`}
        />
      );
    }
    return (
      <img 
        src={item.url} 
        alt={item.title} 
        className={`w-full ${isModal ? 'max-h-[70vh] object-contain' : 'h-auto object-cover'} transition-transform duration-500 group-hover:scale-105`} 
      />
    );
  };

  if (loading) return (
    <div className="h-96 flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-cyan-500/10 border-t-cyan-500 rounded-full animate-spin" />
      <p className="text-cyan-500 font-mono text-xs animate-pulse">SINCRONIZANDO ARCHIVOS MULTIMEDIA...</p>
    </div>
  );

  return (
    <div className="p-2 relative">
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel overflow-hidden group relative break-inside-avoid cursor-pointer"
            onClick={() => setSelectedItem(item)}
          >
            <MediaRenderer item={item} />
            
            {item.media_type === 'video' && (
              <div className="absolute top-3 left-3 bg-black/60 p-1.5 rounded-full text-cyan-400 z-10">
                <Play size={12} fill="currentColor" />
              </div>
            )}

            <div className="absolute inset-0 bg-space-900/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6 border border-cyan-500/30">
              <h4 className="text-sm font-bold text-cyan-400 mb-1 uppercase tracking-tight">{item.title}</h4>
              <p className="text-[10px] text-slate-400 line-clamp-3 mb-4 font-mono leading-relaxed">{item.explanation}</p>
              
              <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="flex-1 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded text-cyan-400 hover:bg-cyan-500 hover:text-space-900 transition-all flex items-center justify-center gap-2 text-[10px] font-bold uppercase"
                >
                  <Expand size={14} /> Expandir
                </button>
                <button 
                  onClick={() => handleDownload(item.url)}
                  className="p-2 bg-slate-800 border border-slate-700 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-950/95 backdrop-blur-xl"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="relative max-w-5xl w-full glass-panel p-2 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 z-50 p-2 bg-black/50 rounded-full text-white hover:bg-cyan-500 transition-colors">
                <X size={20} />
              </button>

              <MediaRenderer item={selectedItem} isModal={true} />
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedItem.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed max-h-32 overflow-y-auto custom-scrollbar font-mono">
                  {selectedItem.explanation}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}