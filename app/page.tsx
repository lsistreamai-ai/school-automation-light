'use client';

import { useState } from 'react';
import { workflows } from '@/data/workflows';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import WorkflowCard from '@/components/WorkflowCard';
import CategoryFilter from '@/components/CategoryFilter';
import Pricing from '@/components/Pricing';

export default function Home() {
  const [category, setCategory] = useState('all');

  const filteredWorkflows = category === 'all'
    ? workflows
    : workflows.filter((w) => w.category === category);

  return (
    <main className="min-h-screen bg-white">
      <Hero />
      
      <section id="demos" className="py-12 sm:py-16 md:py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2 sm:mb-4">
            Live School Demos
          </h2>
          <p className="text-sm sm:text-base text-slate-600 text-center mb-6 sm:mb-8 px-2">
            Click "Run Demo" to see each workflow in action
          </p>

          <CategoryFilter active={category} onChange={setCategory} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredWorkflows.map((workflow) => (
              <WorkflowCard key={workflow.id} workflow={workflow} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <Pricing />

      <footer className="py-6 sm:py-8 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-xs sm:text-sm">
          <p>Language Services International (PET) Ltd.</p>
          <p className="mt-1">Business Registration: 61683087</p>
        </div>
      </footer>
    </main>
  );
}
