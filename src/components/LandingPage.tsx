import { useState } from 'react';
import { 
  Brain, Cpu, Database, ShieldCheck, Activity, Search, 
  ArrowRight, Check, Play, Mail, Phone, MapPin, GitBranch,
  Terminal, Layers
} from 'lucide-react';

interface LandingPageProps {
  onLaunchDashboard: () => void;
}

export default function LandingPage({ onLaunchDashboard }: LandingPageProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [pricePeriod, setPricePeriod] = useState<'monthly' | 'yearly'>('monthly');

  const steps = [
    {
      title: "Document Ingestion & OCR",
      desc: "Raw manuals, SOPs, drawings, and logs are ingested. Document Intelligence splits PDF/Excel pages and runs OCR over diagrams.",
      agent: "IngestionAgent v2.1"
    },
    {
      title: "Vector & Graph Indexing",
      desc: "Text chunks are converted to vectors and stored in Qdrant. Entities (Pumps, Valves, Engineers) are extracted to Neo4j.",
      agent: "GraphBuilderAgent v1.9"
    },
    {
      title: "Dynamic RAG Retrieval",
      desc: "User query triggers parallel retrieval: Vector search checks manuals; Knowledge Graph traces engineering dependencies.",
      agent: "RetrieverAgent v2.0"
    },
    {
      title: "Multi-Agent Evaluation",
      desc: "Specialist Agents (Maintenance, Compliance) evaluate the retrieved context, flagging anomalies or SOP violations.",
      agent: "ValidatorAgent v1.5"
    },
    {
      title: "Synthesized Output",
      desc: "Gemini models synthesize the verified answers, generating exact citations, confidence gauges, and action logs.",
      agent: "SynthesizerAgent v2.2"
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-brand-400 bg-clip-text text-transparent">
                PlantMind
              </span>
              <span className="text-brand-400 font-bold ml-1 text-sm bg-brand-500/10 px-1.5 py-0.5 rounded border border-brand-500/20">AI</span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-brand-400 transition-colors">Features</a>
            <a href="#architecture" className="hover:text-brand-400 transition-colors">Architecture</a>
            <a href="#workflow" className="hover:text-brand-400 transition-colors">Workflow</a>
            <a href="#pricing" className="hover:text-brand-400 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onLaunchDashboard}
              className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-brand-500/25 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Launch Console <ArrowRight className="w-4 h-4" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 flex items-center justify-center">
        {/* Abstract background graphics */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 left-[20%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-brand-300 text-xs font-semibold mb-6 tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            Next-Gen Industrial Agent Platform
          </div>

          <h1 className="font-display font-black text-5xl md:text-7xl tracking-tight leading-[1.1] mb-6">
            Industrial Knowledge <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-brand-600 bg-clip-text text-transparent">
              Intelligence at Scale
            </span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Transform operations with multi-agent RAG, interactive knowledge graphs, and automated compliance auditing. Put manuals, SOPs, and telemetry into a single searchable intelligence system.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onLaunchDashboard}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 font-semibold text-white transition-all shadow-xl shadow-brand-500/20 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Enter PlantMind Console <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#architecture"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 font-semibold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-brand-400 fill-brand-400" /> Watch Architecture Overview
            </a>
          </div>

          {/* Quick Metrics Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 p-6 rounded-2xl glass border border-slate-800">
            <div>
              <div className="font-display font-bold text-3xl text-brand-300">94%</div>
              <div className="text-slate-400 text-xs mt-1">Faster Resolution Times</div>
            </div>
            <div className="border-l border-slate-800/80">
              <div className="font-display font-bold text-3xl text-indigo-300">30%</div>
              <div className="text-slate-400 text-xs mt-1">Reduction in Downtime</div>
            </div>
            <div className="border-l border-slate-800/80">
              <div className="font-display font-bold text-3xl text-emerald-300">100%</div>
              <div className="text-slate-400 text-xs mt-1">Audit Trail Accuracy</div>
            </div>
            <div className="border-l border-slate-800/80">
              <div className="font-display font-bold text-3xl text-amber-300">&lt;2 sec</div>
              <div className="text-slate-400 text-xs mt-1">AI Retrieval Latency</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className="py-24 px-6 relative bg-slate-900/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Designed For Mission-Critical Operations
            </h2>
            <p className="text-slate-400 font-light">
              Unlike generic chatbots, PlantMind AI is custom-built to cross-reference multi-structured industrial manuals with real-time sensor streams and strict engineering guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/25 flex items-center justify-center mb-6 text-brand-400 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">AI Knowledge Copilot</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Conversational RAG interface providing instantly cited guidance from equipment logs, specifications, and SOPs with strict confidence-score thresholds.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">Document Intelligence OCR</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Ingest PDF manuals, maintenance records, and CAD schematics. AI processes layout diagrams, tabular values, and converts scanned charts into clean vector databases.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                <GitBranch className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">Neo4j Knowledge Graph</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Map complex connections: Equipment &rarr; Maintenance Records &rarr; Defect Signatures &rarr; Engineers. Navigate engineering dependencies in a fully interactive spatial graph.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">Predictive Maintenance Agent</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Monitors temperature, pressure, and vibration feeds. Automatically flags anomalies, performs root cause diagnostic checks, and schedules inspections.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">Compliance Intelligence</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Continuously compares operational checklists and calibration cycles against OSHA, EPA, and ASME regulations. Detects documentation gaps and generates audit reports.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-2xl glass hover:border-brand-500/35 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center mb-6 text-sky-400 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-100">Multi-Agent Orchestrator</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Coordinated teams of specialized agents collaborate behind the scenes. View real-time validation logs and decision-making chains for every query.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Agent Architecture Visualization */}
      <section id="architecture" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-brand-400 font-bold text-xs uppercase tracking-widest mb-2">Technical Blueprint</div>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Multi-Agent Architecture Flow
            </h2>
            <p className="text-slate-400 font-light">
              An enterprise integration linking unstructured documents and operational metrics to specialist AI engines.
            </p>
          </div>

          <div className="glass rounded-3xl p-8 md:p-12 border border-slate-800 relative overflow-hidden">
            {/* Visual Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              
              {/* Box 1: Sources */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-500/30 transition-all">
                <div>
                  <span className="text-[10px] text-brand-400 font-semibold tracking-widest uppercase">Input Tier</span>
                  <h4 className="font-display font-bold text-lg text-slate-100 mt-1 mb-3">Plant Documents</h4>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    PDF manuals, excel logs, maintenance reports, ASME/OSHA regulations.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">.pdf</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">.xlsx</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">.docx</span>
                </div>
              </div>

              {/* Arrow Connector */}
              <div className="hidden lg:flex items-center justify-center text-slate-700">
                <div className="w-full flex items-center">
                  <div className="h-0.5 w-full bg-gradient-to-r from-brand-500 to-indigo-500 relative">
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-l-[6px] border-y-transparent border-l-indigo-500" />
                  </div>
                </div>
              </div>

              {/* Box 2: Extraction & Vector Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-500/30 transition-all">
                <div>
                  <span className="text-[10px] text-indigo-400 font-semibold tracking-widest uppercase">Indexing Tier</span>
                  <h4 className="font-display font-bold text-lg text-slate-100 mt-1 mb-3">Extraction Agents</h4>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    Ingestion agent triggers OCR and formats tabular schemas into vector chunks & equipment graphs.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 text-[10px]">
                  <span className="flex items-center gap-1 text-slate-300 bg-brand-950/40 border border-brand-500/20 px-2 py-1 rounded font-mono">
                    <Database className="w-3 h-3 text-brand-400" /> Qdrant Vector
                  </span>
                  <span className="flex items-center gap-1 text-slate-300 bg-indigo-950/40 border border-indigo-500/20 px-2 py-1 rounded font-mono">
                    <GitBranch className="w-3 h-3 text-indigo-400" /> Neo4j Graph
                  </span>
                </div>
              </div>

              {/* Arrow Connector */}
              <div className="hidden lg:flex items-center justify-center text-slate-700">
                <div className="w-full flex items-center">
                  <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 to-brand-500 relative">
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-l-[6px] border-y-transparent border-l-brand-500" />
                  </div>
                </div>
              </div>

              {/* Box 3: Specialist Agent Layer */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-500/30 transition-all lg:col-span-1">
                <div>
                  <span className="text-[10px] text-emerald-400 font-semibold tracking-widest uppercase">Orchestration</span>
                  <h4 className="font-display font-bold text-lg text-slate-100 mt-1 mb-3">Specialist Agents</h4>
                  <p className="text-slate-400 text-xs font-light leading-relaxed">
                    Collaborative engines evaluating retrieval scopes, compliance laws, and maintenance warnings.
                  </p>
                </div>
                <div className="mt-6 space-y-1 text-[10px] text-slate-300">
                  <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-brand-400" /> Maintenance Agent</div>
                  <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-indigo-400" /> Compliance Checker</div>
                  <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-400" /> Graph Explorer</div>
                </div>
              </div>

            </div>

            {/* Graph DB visualization behind inside container */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
          </div>
        </div>
      </section>

      {/* AI Agent Workflow Interactive Section */}
      <section id="workflow" className="py-24 px-6 bg-slate-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Inside the Agent Reasoning Chain
            </h2>
            <p className="text-slate-400 font-light">
              See how the platform resolves an engineering query step-by-step.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Step Selection list */}
            <div className="lg:col-span-5 space-y-3">
              {steps.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    activeStep === idx 
                      ? 'bg-slate-900 border-brand-500/40 shadow-lg shadow-brand-900/10' 
                      : 'bg-slate-950/40 border-slate-800/80 hover:border-slate-800 hover:bg-slate-900/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                      activeStep === idx ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-200">{s.title}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">{s.agent}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Dynamic Step View Terminal */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
                {/* Terminal Header */}
                <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500" />
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" /> reasoning_kernel.log
                  </span>
                </div>
                {/* Terminal Body */}
                <div className="p-6 font-mono text-sm leading-relaxed min-h-[280px] flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <span className="text-brand-400 select-none">&gt;</span>
                      <p className="text-slate-300">
                        <span className="text-slate-500">[{steps[activeStep].agent}]</span> {steps[activeStep].desc}
                      </p>
                    </div>
                    <div className="text-slate-500 text-xs border-l-2 border-slate-800 pl-3 py-1 italic">
                      Checking constraints. RAG embeddings mapped, confidence threshold initialized.
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-800/80 pt-4 mt-6 flex items-center justify-between text-xs text-slate-500">
                    <span>Task Context: P-101 Schedule query</span>
                    <span className="text-emerald-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> AGENT_IDLE</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-y border-slate-900/80 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Proven in the Field
            </h2>
            <p className="text-slate-400 font-light">
              How engineering and safety teams use PlantMind to run reliable facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between">
              <p className="text-slate-300 text-sm italic leading-relaxed font-light mb-6">
                "PlantMind AI completely changed our audit workflow. Our safety engineers used to spend days searching for safety valves certificates across files. Now, safety regulations discrepancies are caught in seconds."
              </p>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-100">David Reynolds</h4>
                <p className="text-[11px] text-brand-400">VP of Safety Compliance, Apex Chemicals</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between">
              <p className="text-slate-300 text-sm italic leading-relaxed font-light mb-6">
                "The Knowledge Graph integration is brilliant. By linking our historical maintenance reports directly with pumps serials, our technicians can pull up failure diagnostics and checklists on-site, in real time."
              </p>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-100">Sarah Jenkins</h4>
                <p className="text-[11px] text-brand-400">Lead Reliability Engineer, Enercorp Refining</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between">
              <p className="text-slate-300 text-sm italic leading-relaxed font-light mb-6">
                "We had a bearing telemetry warning on compressor C-04. The maintenance agent correctly diagnosed oil starvation, matching the exact warning from the OEM manual index. We avoided a major plant stoppage."
              </p>
              <div>
                <h4 className="font-display font-bold text-sm text-slate-100">Marcus Vance</h4>
                <p className="text-[11px] text-brand-400">Operations Manager, GigaPower LLC</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 relative bg-slate-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Transparent Enterprise Plans
            </h2>
            <p className="text-slate-400 font-light">
              Select the pricing tier that matches your plant count and data requirements.
            </p>
            <div className="inline-flex items-center gap-3 mt-6 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
              <button 
                onClick={() => setPricePeriod('monthly')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  pricePeriod === 'monthly' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Monthly
              </button>
              <button 
                onClick={() => setPricePeriod('yearly')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  pricePeriod === 'yearly' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Yearly (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Tier 1 */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-200 mb-2">Startup Plant</h3>
                <p className="text-slate-400 text-xs font-light mb-6">For single-site facilities and local engineering teams.</p>
                <div className="mb-6">
                  <span className="font-display font-bold text-4xl text-white">
                    {pricePeriod === 'monthly' ? '$390' : '$312'}
                  </span>
                  <span className="text-slate-400 text-sm"> / month</span>
                </div>
                <div className="border-t border-slate-900 pt-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Max 2 active equipment sites
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Ingest up to 500 documents
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> RAG Knowledge Copilot access
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Standard dashboard charts
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchDashboard}
                className="mt-8 w-full py-3 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 text-sm font-semibold text-slate-200 hover:text-white transition-all"
              >
                Get Started
              </button>
            </div>

            {/* Tier 2: Professional */}
            <div className="p-8 rounded-2xl bg-gradient-to-b from-brand-950/20 to-slate-950 border-2 border-brand-500/50 flex flex-col justify-between relative">
              <span className="absolute top-0 right-6 -translate-y-1/2 bg-brand-500 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Most Popular
              </span>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-100 mb-2">Enterprise Operator</h3>
                <p className="text-slate-400 text-xs font-light mb-6">For multi-site corporations and active asset blocks.</p>
                <div className="mb-6">
                  <span className="font-display font-bold text-4xl text-white">
                    {pricePeriod === 'monthly' ? '$1,290' : '$1,032'}
                  </span>
                  <span className="text-slate-400 text-sm"> / month</span>
                </div>
                <div className="border-t border-brand-900/40 pt-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Max 10 active equipment sites
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Ingest up to 5,000 documents
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Interactive Knowledge Graph
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Predictive Maintenance Agent
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Compliance checker (OSHA, ASME)
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchDashboard}
                className="mt-8 w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-sm font-semibold text-white transition-all shadow-lg shadow-brand-500/25"
              >
                Deploy Platform
              </button>
            </div>

            {/* Tier 3: Custom */}
            <div className="p-8 rounded-2xl bg-slate-950 border border-slate-850 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-200 mb-2">Giga Facility</h3>
                <p className="text-slate-400 text-xs font-light mb-6">Fully custom dedicated clusters for national infrastructure.</p>
                <div className="mb-6">
                  <span className="font-display font-bold text-4xl text-white">Custom</span>
                </div>
                <div className="border-t border-slate-900 pt-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Unlimited equipment & site counts
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Custom local vector db deployment
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> Dedicated SLA reliability agent
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-brand-400" /> SSO / LDAP / Active Directory
                  </div>
                </div>
              </div>
              <button 
                onClick={onLaunchDashboard}
                className="mt-8 w-full py-3 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 text-sm font-semibold text-slate-200 hover:text-white transition-all"
              >
                Contact Enterprise Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                Schedule a Private Demo
              </h2>
              <p className="text-slate-400 font-light mb-8 max-w-lg leading-relaxed">
                Connect with our systems reliability engineers to see how PlantMind can plug directly into your SCADA databases and compliance libraries.
              </p>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-400" />
                  <span>integrations@plantmind.ai</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-400" />
                  <span>+1 (800) 555-RAGS</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-brand-400" />
                  <span>Industrial Tech Corridor, Houston, TX</span>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-2xl border border-slate-800/80">
              <form onSubmit={(e) => { e.preventDefault(); alert("Demo request captured! (Simulation)"); }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Sarah Jenkins"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Work Email</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="s.jenkins@enercorp.com"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-500" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Company Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enercorp Refining"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-500" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Message / Inquiry</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your document scale (PDFs, OEM manuals) and which SCADA telemetry databases you integrate with..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-brand-500 resize-none" 
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-sm font-semibold text-white transition-all shadow-lg shadow-brand-500/20"
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-6 border-t border-slate-900 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-brand-400" />
            <span>&copy; 2026 PlantMind AI. All rights reserved. Built for national hackathon demonstrations.</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
            <a href="#" className="hover:text-slate-300">API Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
