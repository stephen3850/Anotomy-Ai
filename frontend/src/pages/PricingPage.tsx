import React from 'react';
import { Crown, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../stores/useAuthStore';

export const PricingPage: React.FC = () => {
  const { user } = useAuthStore();

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Ideal for getting started with basic human anatomy flashcards.',
      features: [
        '10 Daily AI Flashcard Generations',
        'Full Interactive Study Mode',
        'Basic Spaced Repetition (FSRS)',
        'Access to Public Community Decks',
        'Standard Flashcard Export (CSV)',
      ],
      cta: 'Current Plan',
      isPopular: false,
    },
    {
      name: 'Pro',
      price: '$9',
      period: 'per month',
      description: 'For serious medical, nursing, and health sciences students.',
      features: [
        'Unlimited AI Flashcard Generations',
        'Visual Flashcard Studio & Editor',
        'High-Res PNG & Printable PDF Export',
        'Full Interactive 3D Anatomy Access',
        '24/7 AI Anatomy Tutor Assistant',
        'Anki & Quizlet Direct Export',
      ],
      cta: 'Upgrade to Pro',
      isPopular: true,
    },
    {
      name: 'Creator',
      price: '$24',
      period: 'per month',
      description: 'For educators, content creators, and social media channels.',
      features: [
        'Everything in Pro Plan',
        'Short-Form TikTok Video Generator',
        '9:16 Vertical Video Canvas Export',
        'Custom Branding & Watermark Control',
        'Bulk AI Deck & Notes Upload',
        'Priority API Generation Speed',
      ],
      cta: 'Get Creator',
      isPopular: false,
    },
    {
      name: 'Institutional',
      price: '$99',
      period: 'per month',
      description: 'For medical schools, universities, and faculty departments.',
      features: [
        'Everything in Creator Plan',
        'Educator & Classroom Management',
        'Student Analytics & Assignment Tracking',
        'Custom Institutional Library',
        'Paystack / Stripe / M-Pesa Integration',
      ],
      cta: 'Contact Sales',
      isPopular: false,
    },
  ];

  return (
    <div className="space-y-12 py-6 max-w-6xl mx-auto">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Crown className="w-3.5 h-3.5" />
          <span>Flexible Membership Plans</span>
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Invest in Your Medical Education</h1>
        <p className="text-sm text-slate-300">Choose the plan that fits your anatomy study goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`bg-navy-800/80 border rounded-3xl p-6 flex flex-col justify-between relative transition ${
              p.isPopular ? 'border-turquoise-400 shadow-glow-turquoise scale-105' : 'border-navy-700/80 hover:border-slate-500'
            }`}
          >
            {p.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-turquoise-500 text-navy-900 font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
                Most Popular
              </span>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white">{p.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{p.description}</p>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-extrabold text-white">{p.price}</span>
                <span className="text-xs text-slate-400">/{p.period}</span>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-navy-700 text-xs text-slate-300">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-turquoise-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => alert(`Subscribing to ${p.name} Plan via Secure Webhook...`)}
              className={`w-full py-3 mt-6 rounded-xl font-bold text-xs transition ${
                p.isPopular
                  ? 'bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 shadow-glow-turquoise'
                  : 'bg-navy-900 hover:bg-navy-700 text-white border border-navy-600'
              }`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
