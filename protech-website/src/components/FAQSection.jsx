import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/faq';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs font-extrabold tracking-[0.2em] uppercase text-brand-500">TECHNICAL FAQ</h2>
          <p className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">Common Engineering Queries</p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center p-6 text-left font-bold text-slate-900 dark:text-white"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="p-6 pt-0 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
