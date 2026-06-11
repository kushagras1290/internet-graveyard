import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface PageShellProps {
  readonly children: ReactNode;
}

/** Standard page wrapper: fixed header, content offset below it, footer. */
export function PageShell({ children }: PageShellProps) {
  return (
    <>
      <Header />
      <main className="relative z-10 pt-32">{children}</main>
      <Footer />
    </>
  );
}
