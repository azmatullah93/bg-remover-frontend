interface HowItWorksProps {
  steps: string[];
}

export function HowItWorks({ steps }: HowItWorksProps) {
  return (
    <section
      className="mt-16 border-t border-neutral-800 pt-16"
      aria-labelledby="how-it-works-heading"
    >
      <h2 id="how-it-works-heading" className="text-xl font-semibold">
        How it works
      </h2>
      <ol className="mt-8 space-y-4">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-medium text-neutral-400">
              {i + 1}
            </span>
            <span className="text-sm text-neutral-500">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
