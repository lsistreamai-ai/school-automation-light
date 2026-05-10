'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileInput, Mail, Calendar, Table, CheckCircle, User, Sparkles, 
  Send, Clock, MessageCircle, Inbox, FileText, Users, Bell, 
  Folder, AlertTriangle, Camera, Book, Cloud, Play
} from 'lucide-react';
import { Workflow } from '@/data/workflows';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileInput, Mail, Calendar, Table, CheckCircle, User,
  Sparkles, Send, Clock, MessageCircle, Inbox, FileText, Users,
  Bell, Folder, AlertTriangle, Camera, Book, Cloud,
};

const nodeColorsLight = {
  trigger: 'bg-emerald-50 border-emerald-300',
  action: 'bg-blue-50 border-blue-300',
  logic: 'bg-amber-50 border-amber-300',
};

interface Props {
  workflow: Workflow;
}

export default function WorkflowCard({ workflow }: Props) {
  const [isRunning, setIsRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [showOutput, setShowOutput] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Auto-scroll to active node
  useEffect(() => {
    if (stepIndex >= 0 && scrollRef.current && nodeRefs.current[stepIndex]) {
      const container = scrollRef.current;
      const node = nodeRefs.current[stepIndex];
      if (node) {
        container.scrollTo({
          left: node.offsetLeft - container.offsetWidth / 2 + node.offsetWidth / 2,
          behavior: 'smooth'
        });
      }
    }
  }, [stepIndex]);

  const runDemo = () => {
    setIsRunning(true);
    setStepIndex(-1);
    setShowOutput(false);
    
    workflow.demoSteps.forEach((_, i) => {
      setTimeout(() => setStepIndex(i), (i + 1) * 700);
    });
    
    setTimeout(() => {
      setShowOutput(true);
      setIsRunning(false);
    }, workflow.demoSteps.length * 700 + 600);
  };

  const categoryColors: Record<string, string> = {
    teaching: 'bg-emerald-100 text-emerald-700',
    admin: 'bg-blue-100 text-blue-700',
    student: 'bg-purple-100 text-purple-700',
    parent: 'bg-amber-100 text-amber-700',
    assessment: 'bg-rose-100 text-rose-700',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 hover:border-blue-300 transition-all shadow-sm hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2 mb-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 truncate">
            {workflow.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
            {workflow.description}
          </p>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full capitalize flex-shrink-0 ${categoryColors[workflow.category] || 'bg-slate-100 text-slate-700'}`}>
          {workflow.category}
        </span>
      </div>

      {/* Workflow Steps Visualization */}
      <div ref={scrollRef} className="relative py-4 sm:py-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-hide">
        <div className="flex items-center justify-start sm:justify-center gap-1 sm:gap-2 min-w-max px-4">
          {workflow.nodes.map((node, index) => {
            const Icon = iconMap[node.icon] || FileInput;
            const isActive = isRunning && stepIndex >= index;
            const isCurrent = isRunning && stepIndex === index;
            
            return (
              <div key={node.id} className="flex items-center">
                <motion.div
                  ref={el => { nodeRefs.current[index] = el; }}
                  animate={isCurrent ? { scale: [1, 1.12, 1.08] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`relative flex flex-col items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border transition-all duration-300 ${
                    nodeColorsLight[node.type] || 'bg-slate-50 border-slate-200'
                  } ${
                    isCurrent ? 'ring-4 ring-blue-300/50 shadow-lg shadow-blue-500/30 !bg-blue-100 !border-blue-500' :
                    isActive ? 'opacity-100 border-blue-400' : 'opacity-60 hover:opacity-80'
                  }`}
                >
                  <motion.div 
                    animate={isCurrent ? { rotate: [0, -8, 8, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${
                      isCurrent ? 'text-blue-600' : isActive ? 'text-blue-500' : 'text-slate-500'
                    }`} />
                  </motion.div>
                  <span className={`text-[10px] sm:text-xs whitespace-nowrap transition-colors duration-300 ${
                    isCurrent ? 'text-blue-700 font-semibold' : isActive ? 'text-slate-700' : 'text-slate-500'
                  }`}>
                    {node.label}
                  </span>
                  {/* Pulsing glow ring for active step */}
                  {isCurrent && (
                    <motion.div 
                      className="absolute inset-0 rounded-lg border-2 border-blue-400"
                      animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </motion.div>
                {index < workflow.nodes.length - 1 && (
                  <motion.div
                    animate={isActive ? { opacity: 1, backgroundColor: '#3b82f6' } : { opacity: 0.4 }}
                    className="w-4 sm:w-8 h-0.5 mx-0.5 sm:mx-1 transition-all duration-300 bg-slate-300"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Demo Steps Console */}
      <AnimatePresence>
        {stepIndex >= 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-slate-100 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4 font-mono text-xs sm:text-sm max-h-40 overflow-y-auto border border-slate-200"
          >
            <div className="text-slate-400 text-xs mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Running workflow...
            </div>
            {workflow.demoSteps.slice(0, stepIndex + 1).map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: i * 0.05 }}
                className="text-slate-700 py-0.5 flex items-start gap-2"
              >
                <span className="text-blue-500">→</span>
                <span>{step}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Demo Output */}
      <AnimatePresence>
        {showOutput && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2 mb-3 sm:mb-4 max-h-32 overflow-y-auto bg-gradient-to-br from-emerald-50 to-blue-50 rounded-lg p-3 border border-emerald-200"
          >
            <div className="text-emerald-600 text-xs font-semibold mb-2 flex items-center gap-2">
              ✓ Complete
            </div>
            {workflow.demoOutput.map((output, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: i * 0.1 }}
                className="text-sm text-slate-700"
              >
                {output}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Run Button */}
      <motion.button 
        whileHover={{ scale: 1.02 }} 
        whileTap={{ scale: 0.98 }}
        onClick={runDemo} 
        disabled={isRunning}
        className={`w-full py-2.5 sm:py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all text-sm sm:text-base ${
          isRunning 
            ? 'bg-blue-100 text-blue-400 cursor-not-allowed' 
            : 'bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg'
        }`}
      >
        <Play className={`w-4 h-4 ${isRunning ? 'animate-pulse' : ''}`} />
        {isRunning ? 'Running...' : 'Run Demo'}
      </motion.button>
    </motion.div>
  );
}
