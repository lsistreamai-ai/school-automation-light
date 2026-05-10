const plans = [
  {
    name: 'Starter',
    price: 'HK$30K',
    description: 'For schools starting with automation',
    features: [
      '3 automation workflows',
      'Up to 500 students',
      'Email support',
      'Basic training included',
    ],
    highlighted: false,
  },
  {
    name: 'School',
    price: 'HK$60K',
    description: 'Most popular for primary & secondary',
    features: [
      '10 automation workflows',
      'Unlimited students',
      'Priority support',
      'Full teacher training',
      'Custom integrations',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'HK$120K',
    description: 'For school groups & chains',
    features: [
      'All 10+ workflows',
      'Multiple schools',
      'Dedicated support',
      'On-site training',
      'Custom development',
      '1-year warranty',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="py-16 sm:py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2 sm:mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-sm sm:text-base text-slate-600 text-center mb-10 sm:mb-12 px-2">
          One-time investment. No subscriptions. Your school owns everything.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 sm:p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-blue-500/10 to-cyan-500/5 border-2 border-blue-400'
                  : 'bg-white border border-slate-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold rounded-full">
                  RECOMMENDED
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="text-3xl sm:text-4xl font-bold text-slate-900">{plan.price}</div>
                <div className="text-sm text-slate-500">one-time</div>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-6 sm:mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm sm:text-base text-slate-700">
                    <span className="text-blue-500 flex-shrink-0">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`mailto:info@lsistream.ai?subject=School%20Automation%20-%20${plan.name}%20Plan`}
                className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                {plan.highlighted ? 'Most Popular' : 'Get Started'}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-8 px-4">
          💡 IT Innovation Lab funding available — schools can get up to HK$1,000,000. We help you apply.
        </p>
      </div>
    </section>
  );
}
