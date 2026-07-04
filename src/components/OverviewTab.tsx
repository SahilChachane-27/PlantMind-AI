import { 
  FileText, Cpu, ShieldAlert, Zap, Search, ArrowUpRight, 
  TrendingUp, CircleAlert, CheckCircle, Database, Network
} from 'lucide-react';
import type { SystemMetrics, Alert, Equipment } from '../types';

interface OverviewTabProps {
  metrics: SystemMetrics;
  alerts: Alert[];
  equipmentList: Equipment[];
  onSelectTab: (tab: string) => void;
  onSelectAlert: (alertId: string) => void;
}

export default function OverviewTab({ 
  metrics, 
  alerts, 
  equipmentList, 
  onSelectTab,
  onSelectAlert 
}: OverviewTabProps) {
  
  const activeAlerts = alerts.filter(a => a.status === 'active');
  
  // Calculate average equipment health
  const avgHealth = Math.round(
    equipmentList.reduce((acc, eq) => acc + eq.healthScore, 0) / equipmentList.length
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="font-display font-bold text-2xl text-slate-100">Welcome Back, Plant Supervisor</h2>
          <p className="text-slate-400 text-sm mt-1 font-light">
            All telemetry systems nominal. Knowledge graph is synchronized with Q2 maintenance records.
          </p>
        </div>
        <div className="flex gap-3 relative z-10">
          <button 
            onClick={() => onSelectTab('copilot')}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-xs font-semibold text-white rounded-xl transition-all flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" /> Query Copilot
          </button>
          <button 
            onClick={() => onSelectTab('documents')}
            className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 rounded-xl transition-all"
          >
            Upload Document
          </button>
        </div>
        {/* Glow */}
        <div className="absolute right-0 top-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Metric 1 */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Total Documents</span>
            <FileText className="w-4 h-4 text-brand-400" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-slate-100">{metrics.totalDocuments}</div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-0.5">
              +14 this week
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Active Assets</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-slate-100">{metrics.activeAssets}</div>
            <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
              Avg Health: {avgHealth}%
            </span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Compliance Score</span>
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-slate-100">{metrics.complianceScore}%</div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-0.5">
              Target &gt;90%
            </span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider text-rose-300">Critical Alerts</span>
            <CircleAlert className="w-4 h-4 text-rose-400 animate-pulse" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-rose-400">{activeAlerts.length}</div>
            <span className="text-[10px] text-rose-400/80 flex items-center gap-0.5 mt-0.5">
              Action required
            </span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Knowledge Queries</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-slate-100">{metrics.knowledgeQueries}</div>
            <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
              99.8% precision
            </span>
          </div>
        </div>

        {/* Metric 6 */}
        <div className="p-4 rounded-xl glass border border-slate-800/80 flex flex-col justify-between min-h-[110px]">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Maint. Savings</span>
            <TrendingUp className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <div className="font-display font-bold text-2xl text-sky-400">{metrics.maintenanceSavings}</div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-0.5">
              Avoided damage
            </span>
          </div>
        </div>
      </div>

      {/* Alerts and System Status Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Active Alerts Feed */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-display font-bold text-lg text-slate-100">Critical Alerts Pending AI Review</h3>
            <span className="text-xs text-brand-400 font-mono">Real-time Telemetry Monitor</span>
          </div>

          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-5 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:scale-[1.01] ${
                  alert.severity === 'critical' 
                    ? 'bg-rose-950/15 border-rose-500/25 hover:border-rose-500/40' 
                    : alert.severity === 'warning'
                    ? 'bg-amber-950/15 border-amber-500/25 hover:border-amber-500/40'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      alert.severity === 'critical' ? 'bg-rose-500 animate-ping' : alert.severity === 'warning' ? 'bg-amber-500' : 'bg-slate-500'
                    }`} />
                    <span className="text-xs font-mono font-semibold text-slate-400">{alert.equipmentId}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {alert.type}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-sm text-slate-100">{alert.equipmentName}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{alert.message}</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </span>
                  <button 
                    onClick={() => {
                      onSelectTab('maintenance');
                      onSelectAlert(alert.id);
                    }}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-semibold text-brand-300 hover:text-brand-200 transition-all flex items-center gap-1"
                  >
                    Analyze RCA <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: DB Integrity & Agent Status */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-display font-bold text-lg text-slate-100">Pipeline Connectivity</h3>
          
          <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-5">
            {/* Vector DB status */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-800/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Qdrant Vector Cluster</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Connected: index-prod-01</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
                  <CheckCircle className="w-3.5 h-3.5" /> 100% Sync
                </span>
                <span className="text-[10px] text-slate-500 font-mono">14.2k vectors</span>
              </div>
            </div>

            {/* Neo4j status */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-800/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Network className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Neo4j Graph Database</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Active session: bolts://</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
                  <CheckCircle className="w-3.5 h-3.5" /> Healthy
                </span>
                <span className="text-[10px] text-slate-500 font-mono">180 Rel / 56 Nodes</span>
              </div>
            </div>

            {/* AI Agent Kernel */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Cpu className="w-5 h-5 animate-pulse-slow" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Gemini Agent Kernel</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Engine: gemini-2.0-flash</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700 font-mono">
                  IDLE
                </span>
              </div>
            </div>
          </div>

          {/* Quick Notifications feed */}
          <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent System Events</h4>
            <div className="space-y-3 text-[11px]">
              <div className="flex justify-between text-slate-400 border-l border-slate-700 pl-3">
                <div>
                  <span className="font-semibold text-slate-200">New SOP uploaded:</span> SOP-402_Emergency_Shutdown_Procedures.pdf
                </div>
                <span className="text-slate-500 font-mono">10m ago</span>
              </div>
              <div className="flex justify-between text-slate-400 border-l border-slate-700 pl-3">
                <div>
                  <span className="font-semibold text-slate-200">Compliance Gap Flagged:</span> ASME test overdue on B-109
                </div>
                <span className="text-slate-500 font-mono">1h ago</span>
              </div>
              <div className="flex justify-between text-slate-400 border-l border-slate-700 pl-3">
                <div>
                  <span className="font-semibold text-slate-200">Predictive Alert Raised:</span> C-04 Stage 2 cylinder vibration
                </div>
                <span className="text-slate-500 font-mono">2h ago</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
