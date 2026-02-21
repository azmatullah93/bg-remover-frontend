import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-neutral-800">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main navigation">
        <Link href="/" className="text-lg font-medium text-neutral-100 hover:text-white">
          Rmbg
        </Link>
        <div className="flex gap-6 text-sm text-neutral-500">
          <Link href="/" className="hover:text-neutral-300">Home</Link>
          <Link href="/about" className="hover:text-neutral-300">About</Link>
          <Link href="/contact" className="hover:text-neutral-300">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
