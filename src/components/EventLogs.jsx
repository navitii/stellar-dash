import { useEffect, useState } from 'react';

export default function EventLogs() {
  const [logs, setLogs] = useState([
    "> Iniciando secuencia de arranque...",
    "> Conexión con satélite ISS establecida.",
    "> Telemetría sincronizada."
  ]);

  useEffect(() => {
    const messages = [
      "> Ajuste de órbita completado.",
      "> Sensor térmico estable.",
      "> Recibiendo paquete de datos APOD...",
      "> Actualizando base de datos estelar.",
      "> Señal de radio encriptada.",
      "> Micro-meteorito detectado y evadido."
    ];

    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-5), messages[Math.floor(Math.random() * messages.length)]]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-4 font-mono text-[10px] h-full min-h-[150px] flex flex-col justify-end overflow-hidden border-l-2 border-l-cyan-500/50">
      <div className="space-y-1">
        {logs.map((log, i) => (
          <p key={i} className={i === logs.length - 1 ? "text-cyan-400 animate-pulse" : "text-slate-500"}>
            {log}
          </p>
        ))}
      </div>
    </div>
  );
}