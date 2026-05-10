'use client';

import { useState } from 'react';
import { Workflow } from '@/data/workflows';
import { FileInput, Mail, Calendar, Table, CheckCircle, User, Sparkles, Send, Clock, MessageCircle, Inbox, FileText, Users, Bell, Folder, AlertTriangle, Camera, Book, Cloud } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileInput, Mail, Calendar, Table, CheckCircle, User,
  Sparkles, Send, Clock, MessageCircle, Inbox, FileText, Users,
  Bell, Folder, AlertTriangle, Camera, Book, Cloud,
};

interface Props {
  workflow: Workflow;
}

export default function WorkflowCard({ workflow }: Props) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  const categoryColors: Record<string, string> = {
    teaching: 'bg-emerald-100 text-emerald-700',
    admin: 'bg-blue-100 text-blue-700',
    student: 'bg-purple-100 text-purple-700',
    parent: 'bg-amber-100 text-amber-700',
    assessment: 'bg-rose-100 text-rose-700',
  };

  const runDemo = async () => {
    setIsRunning(true);
    setCurrentStep(-1);

    for (let i = 0; i < workflow.nodes.length; i++) {
      setCurrentStep(i);
      await new Promise(resolve => setTimeout(resolve, 600));
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    setIsRunning(false);
    setCurrentStep(-1);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 hover:border-blue-300 transition-all shadow-sm hover:shadow-md">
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
      <div className="relative py-4 sm:py-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-hide">
        <div className="flex items-center justify-start sm:justify-center gap-1 sm:gap-2 min-w-max px-4">
          {workflow.nodes.map((node, index) => {
            const isActive = isRunning && currentStep === index;
            const isPast = isRunning && currentStep > index;
            const Icon = iconMap[node.icon] || FileInput;
            
            return (
              <div key={node.id} className="flex items-center">
                <div className={`
                  relative flex flex-col items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border transition-all duration-300
                  ${isActive ? 'bg-blue-500 border-blue-500 scale-105 shadow-lg' : ''}
                  ${isPast ? 'bg-blue-50 border-blue-300' : ''}
                  ${!isRunning && !isPast ? 'bg-slate-50 border-slate-200' : ''}
                `}>
                  <div className={isActive ? 'text-white' : 'text-slate-500'}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className={`text-[10px] sm:text-xs whitespace-nowrap ${isActive ? 'text-white' : 'text-slate-600'}`}>
                    {node.label}
                  </span>
                </div>
                {index < workflow.nodes.length - 1 && (
                  <div className={`w-4 sm:w-8 h-0.5 mx-0.5 sm:mx-1 transition-all duration-300 ${
                    isPast ? 'bg-blue-400' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={runDemo}
        disabled={isRunning}
        className="w-full py-2 sm:py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-all text-sm sm:text-base bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isRunning ? (
          <>
            <span className="animate-spin">⏳</span>
            Running...
          </>
        ) : (
          <>
            ▶ Run Demo
          </>
        )}
      </button>
    </div>
  );
}
