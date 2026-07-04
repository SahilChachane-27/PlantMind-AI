import { useState, useRef, useEffect } from 'react';
import { 
  Send, Sparkles, Bookmark, Compass, 
  Terminal, ShieldCheck, HelpCircle, ChevronRight 
} from 'lucide-react';
import type { Message, Citation } from '../types';

interface CopilotTabProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export default function CopilotTab({ messages, onSendMessage }: CopilotTabProps) {
  const [inputText, setInputText] = useState('');
  const [activeCitation, setActiveCitation] = useState<Citation | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "What is the maintenance schedule of Pump P-101?",
    "Show safety compliance violations for Boiler B-109",
    "List the critical vibration limits for Compressor C-04"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-180px)] animate-fade-in">
      
      {/* Left Area: Chat Window (Col-span 8) */}
      <div className="lg:col-span-8 flex flex-col justify-between bg-slate-900/40 border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl relative">
        
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/25 flex items-center justify-center text-brand-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-slate-100">Industrial RAG Copilot</h3>
              <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Conversational Memory Enabled
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-slate-400 font-mono">Qdrant VDB</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-slate-400 font-mono">Neo4j GDB</span>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-brand-500/5 border border-brand-500/15 flex items-center justify-center text-slate-500 mb-2">
                <Compass className="w-8 h-8" />
              </div>
              <h4 className="font-display font-bold text-sm text-slate-300">Ask any technical operational question</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-light">
                Retrieve exact details from plant manuals, engineering specifications, historical job records, and standard compliance files.
              </p>
              <div className="pt-4 w-full space-y-2">
                {suggestedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSendMessage(prompt);
                    }}
                    className="w-full p-3 text-left text-xs bg-slate-900 border border-slate-800 rounded-xl hover:border-brand-500/30 hover:bg-slate-900/80 text-slate-400 hover:text-slate-200 transition-all font-light flex items-center gap-2"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-4 ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/25 flex-shrink-0 flex items-center justify-center text-brand-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}
                
                <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-brand-650 text-white rounded-br-none shadow-lg shadow-brand-500/10' 
                    : 'bg-slate-900 border border-slate-800 rounded-bl-none text-slate-350 font-light'
                }`}>
                  {/* Text Content */}
                  <div className="whitespace-pre-line prose prose-invert max-w-none text-xs leading-normal">
                    {msg.content}
                  </div>

                  {/* Message status "Thinking" */}
                  {msg.status === 'thinking' && (
                    <div className="flex items-center gap-1.5 mt-4 text-xs font-mono text-brand-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce delay-100" />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-bounce delay-200" />
                      <span className="ml-1 text-[10px]">Agents executing graph logic...</span>
                    </div>
                  )}

                  {/* Metadata and Citations inside assistant bubble */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap gap-2 items-center">
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mr-1">Sources Cited:</span>
                      {msg.citations.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setActiveCitation(c)}
                          className="px-2 py-0.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[10px] text-brand-300 hover:text-brand-200 transition-all font-mono rounded flex items-center gap-1"
                        >
                          <Bookmark className="w-2.5 h-2.5" /> {c.title.split('_').slice(1).join('_') || c.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/60">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about pump parameters, maintenance SOPs, safety valves schedules..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500/70"
            />
            <button 
              type="submit"
              className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold shadow-lg shadow-brand-500/10 transition-all flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          {messages.length > 0 && (
            <div className="flex gap-4 mt-2 text-[10px] text-slate-500 font-light">
              <span>Try asking: "List safety regulations for Boiler B-109"</span>
            </div>
          )}
        </div>

      </div>

      {/* Right Area: Citation Inspector and Agent Logs (Col-span 4) */}
      <div className="lg:col-span-4 flex flex-col gap-6 h-full">
        
        {/* Confidence Dial Panel & Citation Inspector */}
        <div className="p-5 rounded-2xl glass border border-slate-800/80 flex flex-col justify-between flex-1">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Evidence Inspector
            </h4>

            {activeCitation ? (
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-display font-bold text-sm text-slate-100">{activeCitation.title}</h5>
                    <span className="text-[10px] text-slate-500 font-mono">
                      Page {activeCitation.page} • {activeCitation.section}
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 bg-brand-950 text-brand-300 border border-brand-500/20 font-mono rounded">
                    Match: {activeCitation.matchScore}%
                  </span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 text-xs text-slate-450 leading-relaxed font-light font-mono max-h-[140px] overflow-y-auto">
                  "{activeCitation.text}"
                </div>
                <button
                  onClick={() => setActiveCitation(null)}
                  className="w-full py-1.5 border border-slate-800 hover:border-slate-700 bg-slate-900/50 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-semibold transition-all"
                >
                  Clear Selection
                </button>
              </div>
            ) : (
              <div className="h-[180px] flex flex-col items-center justify-center text-center text-slate-500 border border-dashed border-slate-800/80 rounded-xl">
                <HelpCircle className="w-8 h-8 mb-2 text-slate-600" />
                <p className="text-xs max-w-[200px] font-light">
                  Click on any citation in the chat response to inspect original document text.
                </p>
              </div>
            )}
          </div>

          {/* Confidence Dial Display */}
          {messages.length > 0 && messages[messages.length - 1].role === 'assistant' && (
            <div className="border-t border-slate-800/80 pt-4 mt-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Confidence Score</span>
                <div className="font-display font-extrabold text-2xl text-emerald-400 mt-1">
                  {messages[messages.length - 1].confidenceScore || 85}%
                </div>
              </div>
              <div className="w-16 h-8 flex items-end">
                <div className="w-full bg-slate-850 h-3 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${messages[messages.length - 1].confidenceScore || 85}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Multi-Agent Reasoning Logs */}
        <div className="p-5 rounded-2xl glass border border-slate-800/80 flex flex-col h-[280px]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-brand-400" /> Multi-Agent Execution Logs
          </h4>
          
          <div className="flex-1 bg-slate-950 rounded-xl p-3 border border-slate-900 overflow-y-auto font-mono text-[10px] text-slate-400 space-y-2.5">
            {messages.length > 0 && messages[messages.length - 1].agentLogs ? (
              messages[messages.length - 1].agentLogs?.map((log, idx) => (
                <div key={idx} className="flex gap-1.5 items-start">
                  <ChevronRight className="w-3 h-3 text-brand-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-350">{log}</span>
                </div>
              ))
            ) : (
              <div className="text-slate-650 italic h-full flex items-center justify-center text-center">
                Agent kernel idle. Waiting for query submission.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
