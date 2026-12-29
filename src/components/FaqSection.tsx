import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services do you offer?',
    answer:
      'I cover end-to-end Product & UI/UX Design, responsive Frontend Development (HTML, CSS, JavaScript), Graphic & Brand Identity Design, and interactive prototyping in Figma and Framer. You can hire me for a focused design sprint or full concept-to-code delivery.',
  },
  {
    question: 'How does your typical project timeline work?',
    answer:
      'Brand visual systems and landing page redesigns usually take 1–2 weeks. Multi-screen web applications, design systems, or full frontend builds typically range from 3–6 weeks depending on scope and revision rounds.',
  },
  {
    question: 'Can you both design and build the final product?',
    answer:
      'Yes. Moving directly from Figma and Framer into clean, modular HTML, CSS, and JavaScript keeps spacing, typography, and interaction pacing faithful without handoff friction.',
  },
  {
    question: 'How is pricing structured?',
    answer:
      'Most projects are quoted as a fixed scope with milestone checkpoints (discovery, high-fidelity UI, and build/handoff). For ongoing product support, I also offer flexible monthly retainers. Share your budget range on the Contact page for a tailored estimate.',
  },
  {
    question: 'How do we communicate and handle revisions?',
    answer:
      'We stay aligned through concise async check-ins via email or WhatsApp, shared Figma/Framer preview links, and structured feedback windows at each milestone so decisions stay fast and clear.',
  },
  {
    question: 'What do you need from me to get started?',
    answer:
      'A short project brief covering your goals, target audience, any existing screens or links, and your preferred timeline is plenty. Use the Contact form or WhatsApp quick-chat to start the conversation.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="flex flex-col gap-6" aria-labelledby="faq-heading">
      <div className="flex flex-col gap-1.5">
        <h2
          id="faq-heading"
          className="font-display text-2xl font-medium tracking-tight text-[#edf1f7]"
        >
          Frequently Asked Questions
        </h2>
        <p className="text-sm text-[#9aa4b8]">
          Quick answers on scope, process, timelines, and getting started.
        </p>
      </div>

      <div className="border-t border-[#1e2636] divide-y divide-[#1e2636]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-btn-${idx}`;
          return (
            <div key={item.question} className="py-1">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="w-full py-4 flex items-center justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b9bff] rounded-lg"
              >
                <span className="font-display text-[15px] sm:text-base font-medium text-[#edf1f7] group-hover:text-[#5b9bff] transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#68738a] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#5b9bff]' : 'rotate-0'
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="pb-4 pr-8 text-sm text-[#9aa4b8] leading-[1.7]"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
