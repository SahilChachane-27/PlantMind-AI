import { useState, useMemo } from 'react';
import { 
  Search, ZoomIn, ZoomOut, RotateCcw, Filter, 
  Database, ShieldAlert, BookOpen, User, Info 
} from 'lucide-react';
import type { GraphNode } from '../types';
import { mockGraphData } from '../mockData';

export default function GraphTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNodeType, setSelectedNodeType] = useState<string>('All');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('EQ-P101');
  const [scale, setScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);

  // Set positions for mock nodes in a pleasant, structured coordinate layout
  const nodePositions: Record<string, { x: number; y: number }> = {
    'EQ-P101': { x: 150, y: 150 },
    'EQ-T302': { x: 450, y: 350 },
    'EQ-C04':  { x: 750, y: 150 },
    'MA-J408': { x: 150, y: 350 },
    'MA-J512': { x: 750, y: 350 },
    'FL-CAV':  { x: 300, y: 250 },
    'FL-VALVE': { x: 600, y: 250 },
    'ENG-SARAH': { x: 450, y: 150 },
    'ENG-JOHN':  { x: 300, y: 450 },
    'REP-VIBE': { x: 600, y: 450 },
    'REP-ROOT': { x: 450, y: 50 }
  };

  const nodeColors: Record<GraphNode['type'], string> = {
    equipment: '#0e91eb', // Brand Blue
    maintenance: '#8b5cf6', // Purple
    failure: '#ef4444', // Red
    engineer: '#10b981', // Emerald Green
    report: '#f59e0b' // Amber
  };

  const nodeIcons: Record<GraphNode['type'], React.ReactNode> = {
    equipment: <Database className="w-3.5 h-3.5" />,
    maintenance: <RotateCcw className="w-3.5 h-3.5" />,
    failure: <ShieldAlert className="w-3.5 h-3.5" />,
    engineer: <User className="w-3.5 h-3.5" />,
    report: <BookOpen className="w-3.5 h-3.5" />
  };

  // Node details lookup
  const activeNodeDetails = useMemo(() => {
    return mockGraphData.nodes.find(n => n.id === selectedNodeId) || null;
  }, [selectedNodeId]);

  // Handle Search and Category Filter
  const filteredNodes = useMemo(() => {
    return mockGraphData.nodes.filter(n => {
      const matchesSearch = n.label.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            n.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedNodeType === 'All' || n.type === selectedNodeType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, selectedNodeType]);

  // Filter edges depending on displayed nodes
  const filteredEdges = useMemo(() => {
    const visibleNodeIds = new Set(filteredNodes.map(n => n.id));
    return mockGraphData.edges.filter(e => 
      visibleNodeIds.has(e.source) && visibleNodeIds.has(e.target)
    );
  }, [filteredNodes]);

  // Check if a node is searched / highlighted
  const isHighlighted = (nodeId: string) => {
    if (!searchTerm) return false;
    const node = mockGraphData.nodes.find(n => n.id === nodeId);
    return node?.label.toLowerCase().includes(searchTerm.toLowerCase());
  };

  // Check if node is connected to the selected node
  const isConnectedToSelected = (nodeId: string) => {
    if (!selectedNodeId) return false;
    if (nodeId === selectedNodeId) return true;
    return mockGraphData.edges.some(e => 
      (e.source === selectedNodeId && e.target === nodeId) ||
      (e.target === selectedNodeId && e.source === nodeId)
    );
  };

  const zoom = (direction: 'in' | 'out') => {
    setScale(prev => {
      if (direction === 'in') return Math.min(prev + 0.15, 2);
      return Math.max(prev - 0.15, 0.5);
    });
  };

  const resetZoom = () => {
    setScale(1);
    setTranslateX(0);
    setTranslateY(0);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-180px)] flex flex-col animate-fade-in">
      
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search equipment, technicians, failures..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500/70"
          />
        </div>

        {/* Legend Filter controls */}
        <div className="flex flex-wrap gap-2 items-center text-xs">
          <span className="text-slate-500 flex items-center gap-1"><Filter className="w-3.5 h-3.5" /> Node Type:</span>
          {['All', 'equipment', 'maintenance', 'failure', 'engineer', 'report'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedNodeType(type)}
              className={`px-3 py-1 rounded-full capitalize font-semibold transition-all border ${
                selectedNodeType === type 
                  ? 'bg-brand-500/10 text-brand-300 border-brand-500/30' 
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Main Graph Split Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 overflow-hidden min-h-0">
        
        {/* Graph Canvas Panel (Col-span 8) */}
        <div className="lg:col-span-8 bg-slate-950/80 border border-slate-800/80 rounded-2xl relative overflow-hidden flex-1 flex flex-col min-h-[350px]">
          
          {/* Zoom controls float */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <button 
              onClick={() => zoom('in')}
              className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-all"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button 
              onClick={() => zoom('out')}
              className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-all"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button 
              onClick={resetZoom}
              className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-all"
              title="Reset Zoom"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-4 left-4 z-10 glass border border-slate-800 p-2.5 rounded-lg text-[10px] space-y-1.5 font-mono text-slate-400">
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#0e91eb]" /> Equipment</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" /> Maintenance</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" /> Failure Node</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" /> Engineer</div>
            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" /> Report File</div>
          </div>

          {/* SVG canvas */}
          <div className="flex-1 w-full h-full cursor-grab active:cursor-grabbing overflow-hidden">
            <svg 
              className="w-full h-full"
              viewBox="0 0 900 550"
              style={{
                background: 'radial-gradient(circle, rgba(15,23,42,0.4) 0%, rgba(11,15,25,0.9) 100%)'
              }}
            >
              <g 
                transform={`scale(${scale}) translate(${translateX}, ${translateY})`}
                className="transition-transform duration-300 ease-out origin-center"
              >
                {/* Edges Lines */}
                {filteredEdges.map((edge) => {
                  const srcPos = nodePositions[edge.source];
                  const tgtPos = nodePositions[edge.target];
                  if (!srcPos || !tgtPos) return null;

                  const isEdgeActive = selectedNodeId === edge.source || selectedNodeId === edge.target;

                  return (
                    <g key={edge.id}>
                      <line
                        x1={srcPos.x}
                        y1={srcPos.y}
                        x2={tgtPos.x}
                        y2={tgtPos.y}
                        stroke={isEdgeActive ? '#38abfa' : '#334155'}
                        strokeWidth={isEdgeActive ? 2 : 1}
                        strokeDasharray={edge.label === 'PLANNED_JOB' ? '4,4' : 'none'}
                        opacity={isEdgeActive ? 0.9 : 0.4}
                      />
                      {/* Edge Label text in middle */}
                      {isEdgeActive && (
                        <text
                          x={(srcPos.x + tgtPos.x) / 2}
                          y={(srcPos.y + tgtPos.y) / 2 - 5}
                          fill="#64748b"
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                          className="bg-slate-900 px-1"
                        >
                          {edge.label}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Nodes Circles */}
                {filteredNodes.map((node) => {
                  const pos = nodePositions[node.id];
                  if (!pos) return null;

                  const isSelected = selectedNodeId === node.id;
                  const isNodeConnected = isConnectedToSelected(node.id);
                  const isSearched = isHighlighted(node.id);

                  return (
                    <g 
                      key={node.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      className="cursor-pointer group"
                      onClick={() => setSelectedNodeId(node.id)}
                    >
                      {/* Outer Glow ring */}
                      {(isSelected || isSearched) && (
                        <circle
                          r={28}
                          fill="none"
                          stroke={nodeColors[node.type]}
                          strokeWidth="2"
                          className="animate-pulse"
                        />
                      )}

                      {/* Main node bubble */}
                      <circle
                        r={20}
                        fill={nodeColors[node.type]}
                        opacity={isSelected ? 1 : isNodeConnected ? 0.85 : 0.4}
                        className="transition-opacity duration-300 shadow-xl"
                      />

                      {/* Inner white circle icon boundary */}
                      <circle
                        r={12}
                        fill="#0f172a"
                      />

                      {/* Centered Icon */}
                      <g 
                        transform="translate(-7, -7)"
                        className="text-slate-350"
                        style={{ color: isSelected ? nodeColors[node.type] : '#94a3b8' }}
                      >
                        {nodeIcons[node.type]}
                      </g>

                      {/* Node Label Text */}
                      <text
                        y={32}
                        fill={isSelected ? '#f1f5f9' : '#94a3b8'}
                        fontSize="10"
                        fontFamily="sans-serif"
                        textAnchor="middle"
                        fontWeight={isSelected ? 'bold' : 'normal'}
                        opacity={isSelected ? 1 : isNodeConnected ? 0.9 : 0.5}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-xs text-slate-500">
            <span>Graph Source: Neo4j Server (Live Sync)</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> DB Connection Active</span>
          </div>

        </div>

        {/* Node Metadata Side Inspector (Col-span 4) */}
        <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-2xl glass border border-slate-800/80 overflow-y-auto">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-brand-400" /> Graph Node Inspector
            </h4>

            {activeNodeDetails ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {activeNodeDetails.type} Node
                  </span>
                  <h3 className="font-display font-bold text-lg text-slate-100 mt-2">{activeNodeDetails.label}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">UID: {activeNodeDetails.id}</p>
                </div>

                <div className="space-y-3">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Properties</h5>
                  <div className="space-y-2">
                    {activeNodeDetails.details && Object.entries(activeNodeDetails.details).map(([key, val]) => (
                      <div key={key} className="p-2.5 bg-slate-950 rounded-lg border border-slate-900 text-xs flex justify-between">
                        <span className="text-slate-500">{key}</span>
                        <span className="font-semibold text-slate-300">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Relationship Mapping</h5>
                  <div className="space-y-2 text-[10px]">
                    {mockGraphData.edges
                      .filter(e => e.source === selectedNodeId || e.target === selectedNodeId)
                      .map((edge) => {
                        const isSource = edge.source === selectedNodeId;
                        const relatedId = isSource ? edge.target : edge.source;
                        const relatedNode = mockGraphData.nodes.find(n => n.id === relatedId);
                        
                        return (
                          <div key={edge.id} className="flex items-center gap-2 text-slate-400">
                            <span className="font-mono text-brand-400">{edge.label}</span>
                            <span>{isSource ? '→' : '←'}</span>
                            <span className="text-slate-200">{relatedNode?.label}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-slate-500 text-xs italic">
                Select any node inside the knowledge graph to view its detailed relationship attributes.
              </div>
            )}
          </div>

          {activeNodeDetails?.type === 'equipment' && (
            <div className="pt-4 border-t border-slate-800/80 mt-6 flex justify-between items-center text-xs">
              <span className="text-slate-500">Linked documents: 2</span>
              <button 
                onClick={() => {
                  alert(`Navigating to query logs for ${activeNodeDetails.label}`);
                }}
                className="text-brand-400 font-semibold hover:text-brand-300 transition-colors"
              >
                Inspect logs &rarr;
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
