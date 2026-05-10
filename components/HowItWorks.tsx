export default function HowItWorks() {
  const steps = [
    {
      emoji: '🎯',
      number: '01',
      title: 'Choose a Workflow',
      description: 'Pick from 10+ school automation workflows — grading, reports, attendance, and more.',
    },
    {
      emoji: '▶️',
      number: '02',
      title: 'Click Run Demo',
      description: 'See the automation in action. Watch data flow through each step in real-time.',
    },
    {
      emoji: '🚀',
      number: '03',
      title: 'Customize & Deploy',
      description: 'We tailor the workflow to your school\'s needs and set everything up for you.',
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2 sm:mb-4">
          How It Works
        </h2>
        <p className="text-sm sm:text-base text-slate-600 text-center mb-10 sm:mb-16 px-2">
          From demo to deployment in 3 simple steps
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 h-full shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl sm:text-5xl mb-4">{step.emoji}</div>
                <div className="text-blue-600 font-bold text-sm mb-2">{step.number}</div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-slate-300 text-2xl">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
