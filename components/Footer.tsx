import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-neutral-500">© {new Date().getFullYear()} Rmbg. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-neutral-500">
            <Link href="/privacy-policy" className="hover:text-neutral-300">Privacy</Link>
            <Link href="/terms-of-service" className="hover:text-neutral-300">Terms</Link>
            <Link href="/contact" className="hover:text-neutral-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
