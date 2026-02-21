import Link from "next/link";
import { FILE_VALIDATION } from "@/lib/validation/fileValidation";

const items = [
  {
    q: "Are images stored?",
    a: "No. Images exist only in memory during processing and are deleted immediately after the result is sent. We do not store or retain your photos.",
  },
  {
    q: "Is the tool free?",
    a: "Yes. Rmbg is free to use with no signup required.",
  },
  {
    q: "What formats are supported?",
    a: "JPEG, PNG, and WebP.",
  },
  {
    q: "What is the file size limit?",
    a: `Maximum file size is ${FILE_VALIDATION.maxSizeMb} MB.`,
  },
  {
    q: "How long does processing take?",
    a: "Typically a few seconds, depending on image size and server load.",
  },
  {
    q: "Is my data private?",
    a: (
      <>
        Yes. Images are processed in memory and never saved. See our{" "}
        <Link href="/privacy-policy" className="text-neutral-300 underline hover:text-white">
          Privacy Policy
        </Link>{" "}
        for details.
      </>
    ),
  },
];

export function FAQ() {
  return (
    <section className="mt-24 border-t border-neutral-800 pt-16" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-xl font-semibold">
        Frequently asked questions
      </h2>
      <dl className="mt-8 space-y-6">
        {items.map(({ q, a }) => (
          <div key={q}>
            <dt className="text-sm font-medium text-neutral-300">{q}</dt>
            <dd className="mt-2 text-sm text-neutral-500">
              {typeof a === "string" ? a : a}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
