import { useState } from 'react';
import { MdAdd, MdRemove } from 'react-icons/md';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import { faqItems } from '../../data/faq';

function AccordionItem({ item, isOpen, onClick }) {
  return (
    <div className="border-b border-gray-100 dark:border-gray-800">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-civic-600 dark:hover:text-civic-400"
      >
        <span className="text-base font-medium text-gray-900 dark:text-white pr-4">
          {item.question}
        </span>
        {isOpen ? (
          <MdRemove className="h-5 w-5 flex-shrink-0 text-civic-500" />
        ) : (
          <MdAdd className="h-5 w-5 flex-shrink-0 text-gray-400" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about CivicCare Africa and how we serve communities."
        />

        <div className="mx-auto max-w-2xl">
          {faqItems.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onClick={() => toggle(item.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
