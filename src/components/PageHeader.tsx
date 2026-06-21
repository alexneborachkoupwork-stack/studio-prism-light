import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface PageHeaderProps {
  index: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}

export function PageHeader({ index, title, intro, children }: PageHeaderProps) {
  return (
    <header className="px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40">
      <Reveal>
        <span className="font-mono text-xs uppercase tracking-[0.3em] opacity-40">{index}</span>
        <h1 className="mt-4 text-5xl font-bold uppercase leading-[0.9] tracking-tighter sm:text-6xl md:text-8xl">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">{intro}</p>}
        {children}
      </Reveal>
    </header>
  );
}
