
import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left hover:text-zinc-300 transition-colors"
      >
        <span className="text-lg font-medium">{question}</span>
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 mb-6' : 'max-h-0'
        }`}
      >
        <p className="text-zinc-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "What does the free trial include?",
      answer: "Full access to core features for 14 days (projects, dashboards, CI/CD connectors and AI insights). No credit card required."
    },
    {
      question: "How does billing and plan pricing work?",
      answer: "We offer per-seat and usage-based pricing models tailored to your team size and operational needs."
    },
    {
      question: "Can I change or cancel my plan at any time?",
      answer: "Yes, you can upgrade, downgrade, or cancel your subscription directly from your dashboard at any time."
    },
    {
      question: "How is my data protected and retained?",
      answer: "We use industry-standard encryption at rest and in transit, with customizable retention policies for enterprise customers."
    },
    {
      question: "Which integrations and CI/CD tools are supported?",
      answer: "We support GitHub, GitLab, Bitbucket, Jenkins, CircleCI, and native AWS/Azure/GCP integrations."
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-6 py-32">
      <div className="mb-12">
        <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest">FAQ</span>
        <h2 className="text-3xl font-medium mt-4">Answers to common questions</h2>
        <p className="text-zinc-400 mt-2">Everything you need to know about plans, security, and support.</p>
      </div>

      <div className="flex flex-col">
        {faqs.map((faq, i) => (
          <FAQItem key={i} question={faq.question} answer={faq.answer} />
        ))}
      </div>
      
      <div className="mt-12 flex items-center justify-between text-zinc-500 text-sm">
        <span>Still have questions? We're here to help:</span>
        <a href="#" className="text-zinc-300 hover:text-white flex items-center gap-1 font-medium">
          Contact Support <span className="text-xs">↘</span>
        </a>
      </div>
    </section>
  );
};

export default FAQ;
