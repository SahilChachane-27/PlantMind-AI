import { useState } from 'react';
import { 
  Download, AlertTriangle, CheckCircle, FileText, Search
} from 'lucide-react';
import type { ComplianceGap } from '../types';

interface ComplianceTabProps {
  complianceGaps: ComplianceGap[];
  onResolveGap: (id: string) => void;
}

export default function ComplianceTab({ complianceGaps, onResolveGap }: ComplianceTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSeverity, setActiveSeverity] = useState<string>('All');

  // Calculate compliance percentage
  const total = complianceGaps.length;
  const resolved = complianceGaps.filter(g => g.status === 'resolved').length;
  const score = total > 0 ? Math.round(((total - (total - resolved)) / total) * 100) : 100;
  
  // Adjusted risk index: high gap = 15pts, medium = 8pts, low = 3pts
  const openGaps = complianceGaps.filter(g => g.status === 'open');
  const riskIndex = openGaps.reduce((acc, g) => {
    if (g.severity === 'high') return acc + 15;
    if (g.severity === 'medium') return acc + 8;
    return acc + 3;
  }, 0);

  const getRiskStatus = (risk: number) => {
    if (risk > 25) return { label: 'HIGH RISK', color: 'text-rose-400' };
    if (risk > 10) return { label: 'MEDIUM RISK', color: 'text-amber-400' };
    return { label: 'MINIMAL RISK', color: 'text-emerald-400' };
  };

  const getSeverityStyle = (severity: ComplianceGap['severity']) => {
    switch (severity) {
      case 'high': return 'text-rose-400 bg-rose-950/40 border-rose-900/30';
      case 'medium': return 'text-amber-400 bg-amber-950/40 border-amber-900/30';
      case 'low': return 'text-blue-400 bg-blue-950/40 border-blue-900/30';
    }
  };

  const filteredGaps = complianceGaps.filter(gap => {
    const matchesSearch = gap.standard.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          gap.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          gap.documentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = activeSeverity === 'All' || gap.severity === activeSeverity;
    return matchesSearch && matchesSeverity;
  });

  const handleExportPDF = () => {
    alert("Generating PlantMind AI PDF Audit Report... (Simulation downloaded)");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Risk Metrics Speedometer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Compliance Score Gauge */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Facility Compliance Score</span>
            <div className="font-display font-extrabold text-4xl text-slate-100">{score}%</div>
            <span className="text-[10px] text-emerald-400">Target &gt;90% limit</span>
          </div>
          {/* Dial Graphic */}
          <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-brand-500 border-r-indigo-500 flex items-center justify-center font-display font-bold text-xs text-brand-300">
            SECURE
          </div>
        </div>

        {/* Risk Index Casing */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Accumulated Risk Index</span>
            <div className={`font-display font-extrabold text-4xl ${getRiskStatus(riskIndex).color}`}>
              {riskIndex}
            </div>
            <span className="text-[10px] text-slate-500">Status: {getRiskStatus(riskIndex).label}</span>
          </div>
          <AlertTriangle className={`w-10 h-10 ${riskIndex > 10 ? 'text-amber-500' : 'text-slate-600'}`} />
        </div>

        {/* Export Reports Card */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border border-slate-800/80 flex flex-col justify-between">
          <div className="text-xs text-slate-350">
            <span className="font-semibold text-slate-200">Regulatory Audit Report Generator</span>
            <p className="text-[11px] text-slate-500 mt-1 font-light">
              Compile full summaries of active gaps, recent maintenance logs, and vector citations into a formal print-ready PDF template.
            </p>
          </div>
          <button 
            onClick={handleExportPDF}
            className="mt-4 px-4 py-2.5 bg-brand-650 hover:bg-brand-600 text-xs font-semibold text-white rounded-xl transition-all flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export PDF Audit Report
          </button>
        </div>

      </div>

      {/* Compliance Gap Analysis Panel */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl">
          
          {/* Search Gaps */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search gaps, codes, standard titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-850 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500/70"
            />
          </div>

          {/* Severity selector */}
          <div className="flex gap-2 items-center text-xs">
            <span className="text-slate-500">Filter Severity:</span>
            {['All', 'high', 'medium', 'low'].map((sev) => (
              <button
                key={sev}
                onClick={() => setActiveSeverity(sev)}
                className={`px-3 py-1 rounded-full capitalize font-semibold transition-all border ${
                  activeSeverity === sev 
                    ? 'bg-brand-500/10 text-brand-300 border-brand-500/30' 
                    : 'text-slate-400 border-transparent hover:text-slate-200'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

        </div>

        {/* Gaps List Display */}
        <div className="space-y-4">
          {filteredGaps.length === 0 ? (
            <div className="p-8 text-center text-slate-500 bg-slate-900/20 border border-slate-800 rounded-xl">
              No regulatory discrepancies matching search conditions.
            </div>
          ) : (
            filteredGaps.map((gap) => (
              <div 
                key={gap.id}
                className={`p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col md:flex-row justify-between gap-6 transition-all hover:border-slate-700 ${
                  gap.status === 'resolved' ? 'opacity-65' : ''
                }`}
              >
                
                {/* Left Side: Standard & Description */}
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-xs text-slate-350">{gap.standard}</span>
                    <span className="text-[10px] text-slate-500">•</span>
                    <span className="text-[10px] text-slate-450 font-mono">{gap.section}</span>
                    <span className="text-[10px] text-slate-500">•</span>
                    <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider ${getSeverityStyle(gap.severity)}`}>
                      {gap.severity}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-light leading-relaxed">
                    {gap.description}
                  </p>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-xs">
                    <span className="text-slate-500 font-semibold">Recommended Fix Action:</span>
                    <p className="text-slate-400 mt-1 font-light leading-relaxed">{gap.recommendedAction}</p>
                  </div>
                </div>

                {/* Right Side: Resolve details */}
                <div className="flex flex-col justify-between items-end gap-4 min-w-[200px] border-t md:border-t-0 md:border-l border-slate-850 pt-4 md:pt-0 md:pl-6">
                  <div className="text-right space-y-1">
                    <div className="text-[10px] text-slate-500">Source Evidence:</div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-indigo-400 font-mono">
                      <FileText className="w-3.5 h-3.5" /> {gap.documentName.split('_').slice(1).join('_') || gap.documentName}
                    </span>
                    <div className="text-[10px] text-slate-500 font-mono mt-0.5">Flagged: {gap.dateFlagged}</div>
                  </div>

                  {gap.status === 'open' ? (
                    <button 
                      onClick={() => onResolveGap(gap.id)}
                      className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400 hover:text-emerald-300 rounded-xl transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Resolve Gap
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-xl border border-emerald-900/30">
                      <CheckCircle className="w-3.5 h-3.5" /> Checked & Addressed
                    </span>
                  )}
                </div>

              </div>
            ))
          )}
        </div>

      </div>

    </div>
  );
}
