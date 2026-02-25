import Link from "next/link";
import { enabledTools } from "@/lib/tools";

export function ToolsDirectory() {
  return (
    <section
      className="border-t border-neutral-800 py-16"
      aria-labelledby="tools-directory-heading"
    >
      <h2 id="tools-directory-heading" className="text-xl font-semibold">
        Tools Directory
      </h2>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {enabledTools.map((tool) => (
          <li key={tool.id}>
            <Link
              href={`/${tool.route}`}
              className="block rounded-lg border border-neutral-800 p-4 transition-colors hover:border-neutral-700 hover:bg-neutral-900/50"
            >
              <h3 className="font-medium text-neutral-100">{tool.name}</h3>
              <p className="mt-2 text-sm text-neutral-500">{tool.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
