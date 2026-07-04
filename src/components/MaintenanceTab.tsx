import { useState, useEffect } from 'react';
import { 
  Activity, Cpu, Wrench, Thermometer, 
  Gauge, RefreshCw, CheckCircle2, HelpCircle
} from 'lucide-react';
import type { Equipment, Alert } from '../types';

interface MaintenanceTabProps {
  equipmentList: Equipment[];
  alerts: Alert[];
  selectedAlertId: string | null;
  onClearSelectedAlert: () => void;
}

export default function MaintenanceTab({ 
  equipmentList, 
  alerts, 
  selectedAlertId,
  onClearSelectedAlert 
}: MaintenanceTabProps) {
  const [activeEqId, setActiveEqId] = useState<string>('P-101');

  useEffect(() => {
    if (selectedAlertId) {
      const matchingAlert = alerts.find(a => a.id === selectedAlertId);
      if (matchingAlert) {
        setActiveEqId(matchingAlert.equipmentId);
      }
    }
  }, [selectedAlertId, alerts]);

  // Find currently active equipment details
  const activeEq = equipmentList.find(e => e.id === activeEqId) || equipmentList[0];

  // Find relevant alert details
  const activeAlert = alerts.find(a => a.equipmentId === activeEq.id && a.status === 'active');

  const getStatusColor = (status: Equipment['status']) => {
    switch (status) {
      case 'nominal': return 'text-emerald-400 bg-emerald-950/40 border-emerald-900/30';
      case 'warning': return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'critical': return 'text-rose-400 bg-rose-950/40 border-rose-900/30';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Equipment Quick Selector */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {equipmentList.map((eq) => (
          <button
            key={eq.id}
            onClick={() => {
              setActiveEqId(eq.id);
              onClearSelectedAlert();
            }}
            className={`p-4 rounded-xl border text-left transition-all ${
              activeEqId === eq.id 
                ? 'bg-slate-900 border-brand-500/50 shadow-lg shadow-brand-900/10' 
                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-center text-xs">
              <span className="font-mono text-slate-500">{eq.id}</span>
              <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase ${getStatusColor(eq.status)}`}>
                {eq.status}
              </span>
            </div>
            <h4 className="font-display font-bold text-sm text-slate-200 mt-2 truncate">{eq.name}</h4>
            
            {/* Mini progress health bar */}
            <div className="mt-3 space-y-1">
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Health Score</span>
                <span className="font-semibold text-slate-350">{eq.healthScore}%</span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    eq.healthScore > 80 ? 'bg-emerald-500' : eq.healthScore > 50 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${eq.healthScore}%` }}
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Primary Split Telemetry & Root Cause */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Sensor feeds and parameters (Col-span 7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-lg text-slate-100">Live Telemetry Feed</h3>
            <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow text-brand-400" /> Sensor poll: 100ms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Temp Sensor */}
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Casing Temperature</span>
                <div className="font-display font-bold text-2xl text-slate-200">
                  {activeEq.metrics.temperature}°C
                </div>
                <span className="text-[10px] text-slate-500">Max limit: 80°C</span>
              </div>
              <Thermometer className="w-8 h-8 text-orange-400 opacity-80" />
            </div>

            {/* Pressure Sensor */}
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Discharge Pressure</span>
                <div className="font-display font-bold text-2xl text-slate-200">
                  {activeEq.metrics.pressure} PSI
                </div>
                <span className="text-[10px] text-slate-500">Rated: 350 PSI</span>
              </div>
              <Gauge className="w-8 h-8 text-sky-400 opacity-80" />
            </div>

            {/* Vibration Sensor */}
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Radial Vibration</span>
                <div className={`font-display font-bold text-2xl ${
                  activeEq.metrics.vibration > 6 ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {activeEq.metrics.vibration} mm/s
                </div>
                <span className="text-[10px] text-slate-500">Trip limit: 10 mm/s</span>
              </div>
              <Activity className="w-8 h-8 text-brand-400 opacity-80" />
            </div>

          </div>

          {/* Telemetry charts simulation container */}
          <div className="p-6 rounded-2xl glass border border-slate-800 relative overflow-hidden min-h-[220px] flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300">Spectral Vibration FFT Waveform</span>
              <span className="text-[10px] text-brand-400 bg-brand-950/40 border border-brand-500/20 px-2 py-0.5 rounded font-mono">
                Model Match: Bearing Wear Case
              </span>
            </div>

            {/* Waveform graphic */}
            <div className="h-32 flex items-end justify-between gap-1 w-full mt-4">
              {Array.from({ length: 40 }).map((_, idx) => {
                const height = activeEq.status === 'critical'
                  ? Math.sin(idx * 0.8) * 40 + 60 + Math.random() * 20
                  : activeEq.status === 'warning'
                  ? Math.sin(idx * 0.4) * 25 + 40 + Math.random() * 12
                  : Math.sin(idx * 0.2) * 15 + 20 + Math.random() * 6;
                return (
                  <div 
                    key={idx}
                    className={`w-full rounded-t-sm transition-all duration-300 ${
                      activeEq.status === 'critical' ? 'bg-rose-500' : activeEq.status === 'warning' ? 'bg-amber-500' : 'bg-brand-500'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-4">
              <span>0 Hz</span>
              <span>120 Hz (Operating Speed)</span>
              <span>400 Hz</span>
            </div>
          </div>
        </div>

        {/* Right: AI Root Cause Analysis panel (Col-span 5) */}
        <div className="lg:col-span-5 p-6 rounded-2xl glass border border-slate-800/80 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-slate-100 mb-4 flex items-center gap-1.5">
              <Cpu className="w-5 h-5 text-indigo-400" /> AI Root Cause Diagnostics
            </h3>

            {activeAlert && activeAlert.rootCauseAnalysis ? (
              <div className="space-y-6">
                {/* Summary */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-900">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">AI Assessment</span>
                  <p className="text-xs text-slate-350 mt-1 leading-normal font-light">
                    {activeAlert.rootCauseAnalysis.summary}
                  </p>
                </div>

                {/* Details list */}
                <div className="space-y-3">
                  <div className="text-xs">
                    <span className="text-slate-500 font-semibold">Probable Cause:</span>
                    <p className="text-slate-400 mt-1 font-light leading-relaxed">{activeAlert.rootCauseAnalysis.probableCause}</p>
                  </div>
                  <div className="text-xs">
                    <span className="text-slate-500 font-semibold">Recommended Action:</span>
                    <p className="text-slate-400 mt-1 font-light leading-relaxed">{activeAlert.rootCauseAnalysis.recommendation}</p>
                  </div>
                </div>

                {/* Score gauge */}
                <div className="flex justify-between items-center border-t border-slate-800/80 pt-4 text-xs">
                  <div>
                    <span className="text-slate-500">Diagnostic Confidence</span>
                    <div className="font-display font-bold text-lg text-emerald-400 mt-0.5">
                      {activeAlert.rootCauseAnalysis.confidence}%
                    </div>
                  </div>
                  <button 
                    onClick={() => alert(`Creating automated work order for ${activeEq.id} (Simulation)`)}
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-xs font-semibold text-white rounded-xl transition-all flex items-center gap-1"
                  >
                    <Wrench className="w-3.5 h-3.5" /> Dispatch Work Order
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">All parameters nominal.</span>
                    <p className="text-[11px] text-emerald-400/80 mt-0.5">
                      No anomalies detected in temperature or casing vibration loops for {activeEq.id}.
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-dashed border-slate-850 rounded-xl text-center text-slate-500">
                  <HelpCircle className="w-8 h-8 mx-auto text-slate-700 mb-2" />
                  <p className="text-xs max-w-[220px] mx-auto font-light">
                    AI agent triggers root cause trees automatically when thresholds are exceeded.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="text-[10px] text-slate-500 border-t border-slate-800/80 pt-4 mt-6 flex items-center justify-between font-mono">
            <span>Model Version: PM-RCA-v1.8</span>
            <span>Update: 2026-06-22</span>
          </div>
        </div>

      </div>

    </div>
  );
}
