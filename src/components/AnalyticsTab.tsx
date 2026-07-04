import { 
  ResponsiveContainer, LineChart, Line, AreaChart, Area, 
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend 
} from 'recharts';
import { 
  TrendingUp, Activity, ShieldAlert, Zap 
} from 'lucide-react';
import { mockAnalytics } from '../mockData';

export default function AnalyticsTab() {
  const COLORS = ['#3b82f6', '#8b5cf6', '#ef4444', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* KPI stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* KPI 1 */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Average MTBF</span>
            <div className="font-display font-bold text-xl text-slate-200 mt-1">4,210 Hrs</div>
            <span className="text-[10px] text-emerald-400 font-medium">+8% vs last quarter</span>
          </div>
          <Activity className="w-8 h-8 text-brand-400 opacity-60" />
        </div>

        {/* KPI 2 */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Telemetry Scans / day</span>
            <div className="font-display font-bold text-xl text-slate-200 mt-1">1.44 Million</div>
            <span className="text-[10px] text-slate-400">12 sensors per asset</span>
          </div>
          <Zap className="w-8 h-8 text-amber-400 opacity-60" />
        </div>

        {/* KPI 3 */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Calibration Rate</span>
            <div className="font-display font-bold text-xl text-slate-200 mt-1">98.2%</div>
            <span className="text-[10px] text-emerald-400 font-medium">Nominal compliance limit</span>
          </div>
          <ShieldAlert className="w-8 h-8 text-emerald-400 opacity-60" />
        </div>

        {/* KPI 4 */}
        <div className="p-5 bg-slate-900/40 border border-slate-800/80 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">RAG Chunk Matches</span>
            <div className="font-display font-bold text-xl text-slate-200 mt-1">94.8% Precis.</div>
            <span className="text-[10px] text-slate-400">Feedback score metric</span>
          </div>
          <TrendingUp className="w-8 h-8 text-indigo-400 opacity-60" />
        </div>

      </div>

      {/* Recharts Grid (2x2 Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Asset Health Trend (Line) */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-200">Asset Health Score Trend</h4>
            <p className="text-[10px] text-slate-500 font-light">6-Month historical reliability logs</p>
          </div>
          <div className="h-64 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockAnalytics.assetHealthTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[30, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Legend />
                <Line type="monotone" dataKey="Pump" stroke="#3b82f6" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Turbine" stroke="#10b981" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Compressor" stroke="#ef4444" strokeWidth={2.5} />
                <Line type="monotone" dataKey="Average" stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Incident Distribution (Pie) */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-200">Incident Roots Distribution</h4>
            <p className="text-[10px] text-slate-500 font-light">Attributed root mechanical failures</p>
          </div>
          <div className="h-64 text-xs flex flex-col md:flex-row items-center justify-between gap-4 font-mono">
            <div className="w-full md:w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockAnalytics.incidentDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {mockAnalytics.incidentDistribution.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Custom Legend */}
            <div className="w-full md:w-1/2 space-y-2 text-[10px]">
              {mockAnalytics.incidentDistribution.map((item, idx) => (
                <div key={item.name} className="flex justify-between items-center text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-350">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 3: Compliance Audit Progress (Area) */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-200">Compliance Auditing Progress</h4>
            <p className="text-[10px] text-slate-500 font-light">Completed audits vs unresolved gaps</p>
          </div>
          <div className="h-64 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAnalytics.complianceProgress} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAudits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUnresolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                <XAxis dataKey="week" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Legend />
                <Area type="monotone" dataKey="audits" stroke="#10b981" fillOpacity={1} fill="url(#colorAudits)" strokeWidth={2} />
                <Area type="monotone" dataKey="unresolved" stroke="#ef4444" fillOpacity={1} fill="url(#colorUnresolved)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Query Analytics (Bar) */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <div>
            <h4 className="font-display font-bold text-sm text-slate-200">AI Knowledge Query Metrics</h4>
            <p className="text-[10px] text-slate-500 font-light">Hourly copilot enquiries & retrieval accuracy</p>
          </div>
          <div className="h-64 text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockAnalytics.queryAnalytics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.5} />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Legend />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Successful Queries" />
                <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} name="Low Confidence Flags" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
