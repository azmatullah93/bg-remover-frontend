import Image from "next/image";

interface ExampleResultProps {
  readonly slug: string;
  readonly heading: string;
}

export function ExampleResult({ slug, heading }: ExampleResultProps) {
  const beforeSrc = `/examples/${slug}-before.png`;
  const afterSrc = `/examples/${slug}-after.png`;

  return (
    <section
      className="mt-16 border-t border-neutral-800 pt-16"
      aria-labelledby="example-heading"
    >
      <h2 id="example-heading" className="text-xl font-semibold">
        Example result
      </h2>
      <p className="mt-2 text-sm text-neutral-500">
        See how {heading.toLowerCase()} looks with the background removed.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <figure>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900">
            <Image
              src={beforeSrc}
              alt={`Before: ${heading} with original background`}
              width={600}
              height={400}
              className="h-auto w-full object-contain"
              loading="lazy"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
          <figcaption className="mt-2 text-sm text-neutral-500">
            Before
          </figcaption>
        </figure>
        <figure>
          <div className="overflow-hidden rounded-lg border border-neutral-800 bg-[repeating-conic-gradient(#171717_0%_25%,#0a0a0a_0%_50%)] bg-[length:16px_16px]">
            <Image
              src={afterSrc}
              alt={`After: ${heading} with transparent background`}
              width={600}
              height={400}
              className="h-auto w-full object-contain"
              loading="lazy"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
          <figcaption className="mt-2 text-sm text-neutral-500">After</figcaption>
        </figure>
      </div>
    </section>
  );
}
