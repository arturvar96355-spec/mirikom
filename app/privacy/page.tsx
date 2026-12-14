import type { Metadata } from "next";
import { PageShell } from "@/components/sections/PageShell";
import { Rich } from "@/components/ui/Rich";

export const metadata: Metadata = { title: "Политика — Nordwerk" };

export default function Privacy() {
  return (
    <PageShell>
      <section className="container-x pb-32 pt-40">
        <p className="eyebrow mb-4">Документ</p>
        <h1 className="h-display text-5xl md:text-7xl">Политика обработки данных</h1>
        <p className="mt-8 max-w-2xl text-lg text-chrome/80"><Rich>Демо-страница: в рабочем проекте здесь размещается политика обработки персональных данных.</Rich></p>
      </section>
    </PageShell>
  );
}
