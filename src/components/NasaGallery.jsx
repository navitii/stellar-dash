import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';

export default function NasaGallery() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNasaData = async () => {
      try {
        const response = await fetch(
          `https://api.nasa.gov/planetary/apod?api_key=3TpRCJ8zsEzPIdfQxeMJ3Xl71gdfnytcUuymw2bd`
        );
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error cargando la NASA API:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNasaData();
  }, []);

  if (loading) {
    return (
      <div className="glass-panel h-80 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
      </div>
    );
  }

  const getEmbedUrl = (url) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = url.split('v=')[1]?.split('&')[0] || url.split('/').pop();
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`;
    }
    return url;
  };

  console.log("Datos de la NASA API:", data);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel overflow-hidden group relative h-80"
    >
      {data?.media_type === 'video' ? (
        <video
          src={data.url}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <img 
          src={data?.url} 
          alt={data?.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-space-900 via-space-900/40 to-transparent pointer-events-none z-10" />

      <div className="absolute bottom-0 p-6 w-full z-20">
        <div className="flex items-center gap-2 mb-2">
          <Info size={14} className="text-cyan-400" />
          <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold">
            {data?.media_type === 'video' ? 'Video del Día' : 'Imagen del Día'}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white leading-tight">{data?.title}</h3>
        <p className="text-slate-400 text-xs mt-2 line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
          {data?.explanation}
        </p>
      </div>
    </motion.div>
  );
}