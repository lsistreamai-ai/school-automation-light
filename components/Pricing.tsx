const plans = [
  {
    name: 'Starter',
    price: 'HK$3,000',
    period: '/month',
    description: 'For schools starting with automation',
    features: [
      '3 automation workflows',
      'Up to 500 students',
      'Email support',
      'Basic training included',
      'Cloud hosting included',
    ],
    highlighted: false,
  },
  {
    name: 'School',
    price: 'HK$6,000',
    period: '/month',
    description: 'Most popular for primary & secondary',
    features: [
      '10 automation workflows',
      'Unlimited students',
      'Priority support',
      'Full teacher training',
      'Custom integrations',
      'Cloud hosting included',
    ],
    highlighted: true,
  },
  {
    name: 'On-Premise',
    price: 'HK$12,000',
    period: 'one-time',
    description: 'Local deployment for data privacy',
    features: [
      'All 10+ workflows',
      'Unlimited students',
      'Lifetime license',
      'Local server deployment',
      'Full source code access',
      'Hardware not included',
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
          Cloud subscription or one-time local deployment. Your choice.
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
                  MOST POPULAR
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl sm:text-4xl font-bold text-slate-900">{plan.price}</span>
                  <span className="text-sm text-slate-500">{plan.period}</span>
                </div>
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
                {plan.highlighted ? 'Get Started' : 'Contact Us'}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm px-4">
            💡 IT Innovation Lab funding available — schools can get up to HK$1,000,000. We help you apply.
          </p>
          <p className="text-slate-400 text-xs mt-2 px-4">
            On-premise option: Hardware requirements will be assessed based on school size.
          </p>
        </div>
      </div>
    </section>
  );
}
