import { useState } from 'react';
import type { FormEvent } from 'react';
import { 
  Key, User, Bell, Save, CheckCircle, Database, Server
} from 'lucide-react';

export default function SettingsTab() {
  const [profile, setProfile] = useState({
    name: 'Marcus Aurelius',
    email: 'm.aurelius@plantmind.ai',
    role: 'Lead Rotating Equipment Engineer',
    plant: 'Houston Refining Block A'
  });

  const [keys, setKeys] = useState({
    gemini: '••••••••••••••••••••••••••••••••••••',
    qdrantUrl: 'https://qdrant.plantmind.ai:6333',
    qdrantKey: '••••••••••••••••••••••••',
    neo4jUrl: 'bolt://neo4j.plantmind.ai:7687',
    neo4jUser: 'neo4j',
    neo4jPassword: '••••••••••••••••'
  });

  const [notifications, setNotifications] = useState({
    vibrationCritical: true,
    tempWarning: true,
    complianceExpirations: true,
    dailyReport: false
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl animate-fade-in">
      
      {/* Save Success Alert */}
      {saved && (
        <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-xs text-emerald-400 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span>Configuration saved successfully! Simulated pipeline properties updated.</span>
        </div>
      )}

      {/* Grid: Profile & Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Profile Card */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <User className="w-4 h-4 text-brand-400" /> User Profile
          </h4>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-500/70"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Work Email</label>
              <input 
                type="email" 
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-500/70"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Designation / Role</label>
                <input 
                  type="text" 
                  value={profile.role}
                  onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-500/70"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Primary Facility</label>
                <input 
                  type="text" 
                  value={profile.plant}
                  onChange={(e) => setProfile({ ...profile, plant: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-500/70"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications & Tolerances */}
        <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Bell className="w-4 h-4 text-brand-400" /> Alert Limits & Tolerances
          </h4>

          <div className="space-y-4 pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.vibrationCritical}
                onChange={(e) => setNotifications({ ...notifications, vibrationCritical: e.target.checked })}
                className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-brand-600 focus:ring-brand-500" 
              />
              <div className="text-xs">
                <div className="font-semibold text-slate-200">Critical Vibration Alarm</div>
                <div className="text-[10px] text-slate-500">Pings via SMS & Email when RMS exceeds 10.0mm/s.</div>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.tempWarning}
                onChange={(e) => setNotifications({ ...notifications, tempWarning: e.target.checked })}
                className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-brand-600 focus:ring-brand-500" 
              />
              <div className="text-xs">
                <div className="font-semibold text-slate-200">Bearing Temperature Warnings</div>
                <div className="text-[10px] text-slate-500">Triggers AI Root Cause tree compilation on &gt;75°C.</div>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.complianceExpirations}
                onChange={(e) => setNotifications({ ...notifications, complianceExpirations: e.target.checked })}
                className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-brand-600 focus:ring-brand-500" 
              />
              <div className="text-xs">
                <div className="font-semibold text-slate-200">Compliance Validity Alarms</div>
                <div className="text-[10px] text-slate-500">Flag ASME safety valves expirations 30 days in advance.</div>
              </div>
            </label>
          </div>
        </div>

      </div>

      {/* Database & API Credentials */}
      <div className="p-6 rounded-2xl glass border border-slate-800/80 space-y-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Key className="w-4 h-4 text-brand-400" /> Database & LLM Engine Settings
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gemini API Key */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Gemini API Key</label>
            <input 
              type="password" 
              value={keys.gemini}
              onChange={(e) => setKeys({ ...keys, gemini: e.target.value })}
              className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-500/70"
            />
          </div>

          {/* Qdrant Settings */}
          <div className="space-y-3">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider flex items-center gap-1"><Database className="w-3.5 h-3.5 text-brand-450" /> Qdrant Cluster Endpoint</span>
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                value={keys.qdrantUrl}
                onChange={(e) => setKeys({ ...keys, qdrantUrl: e.target.value })}
                placeholder="Endpoint"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
              />
              <input 
                type="password" 
                value={keys.qdrantKey}
                onChange={(e) => setKeys({ ...keys, qdrantKey: e.target.value })}
                placeholder="API Key"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          {/* Neo4j Settings */}
          <div className="space-y-3 md:col-span-2 border-t border-slate-850 pt-4">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider flex items-center gap-1"><Server className="w-3.5 h-3.5 text-indigo-400" /> Neo4j Bolt Instance URL</span>
            <div className="grid grid-cols-3 gap-4">
              <input 
                type="text" 
                value={keys.neo4jUrl}
                onChange={(e) => setKeys({ ...keys, neo4jUrl: e.target.value })}
                placeholder="bolt://host:port"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
              />
              <input 
                type="text" 
                value={keys.neo4jUser}
                onChange={(e) => setKeys({ ...keys, neo4jUser: e.target.value })}
                placeholder="User"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
              />
              <input 
                type="password" 
                value={keys.neo4jPassword}
                onChange={(e) => setKeys({ ...keys, neo4jPassword: e.target.value })}
                placeholder="Password"
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          type="submit"
          className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-sm font-semibold text-white transition-all shadow-lg shadow-brand-500/20 flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" /> Save Pipeline Settings
        </button>
      </div>

    </form>
  );
}
