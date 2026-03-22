import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { useState, useEffect } from 'react';

export default function TelemetryChart() {
  const [data, setData] = useState([]);

  // Simulamos la llegada de datos cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      const newDataPoint = {
        time: new Date().toLocaleTimeString().slice(-5),
        velocity: Math.floor(Math.random() * (28000 - 27500) + 27500), // Velocidad orbital km/h
      };

      setData(current => {
        const updated = [...current, newDataPoint];
        if (updated.length > 15) return updated.slice(1); // Mantener solo 15 puntos
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-6 h-80 flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-slate-400 text-xs uppercase tracking-widest font-bold">Velocidad Orbital</h3>
          <p className="text-2xl font-mono text-cyan-400">
            {data[data.length - 1]?.velocity.toLocaleString() || '---'} <span className="text-sm text-slate-500">km/h</span>
          </p>
        </div>
        <div className="bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded text-[10px] font-bold border border-cyan-500/20">
          LIVE FEED
        </div>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Tooltip 
              contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#06b6d4' }}
            />
            <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
            <Line 
              type="monotone" 
              dataKey="velocity" 
              stroke="#06b6d4" 
              strokeWidth={3} 
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}