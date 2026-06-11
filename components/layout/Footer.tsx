import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="flex w-full flex-col items-center gap-gutter border-t border-corrupted-red/20 bg-surface-lowest px-5 py-20 md:flex-row md:justify-between md:px-16">
      <div className="font-display text-label-caps uppercase tracking-wider text-corrupted-red">
        CONNECTION_LOST // SYSTEM_FAILURE_0x000
      </div>
      <nav className="flex flex-wrap justify-center gap-8" aria-label="Footer">
        {FOOTER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-mono text-label-mono text-outline transition-colors hover:text-corrupted-red hover:line-through"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="font-mono text-label-mono text-outline opacity-50">
        © {new Date().getFullYear()} NO_RIGHTS_RESERVED
      </div>
    </footer>
  );
}
