interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: FAQItem[];
  id?: string;
}

export function FAQSection({ items, id = "faq" }: FAQSectionProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <section
      className="mt-16 border-t border-neutral-800 pt-16"
      aria-labelledby={`${id}-heading`}
    >
      <h2 id={`${id}-heading`} className="text-xl font-semibold">
        Frequently asked questions
      </h2>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <dl className="mt-8 space-y-6">
        {items.map(({ question, answer }) => (
          <div key={question}>
            <dt className="text-sm font-medium text-neutral-300">{question}</dt>
            <dd className="mt-2 text-sm text-neutral-500">{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
