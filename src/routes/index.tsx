import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { PreviewCanvas } from "@/components/car/PreviewCanvas";
import { Button } from "@/components/ui/button";
import { defaultCarConfig } from "@/lib/car-config";
import { ArrowRight, Palette, Gauge, Users } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DreamGarage — Orzudagi mashinangizni yarating va haydang" },
      {
        name: "description",
        content:
          "3D konstruktor: kuzov, rang, g'ildirak va spoylerni tanlang, garajingizda saqlang va to'g'ridan-to'g'ri haydang.",
      },
      { property: "og:title", content: "DreamGarage" },
      { property: "og:description", content: "Orzudagi mashinangizni yarating va haydang." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Nav />
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              3D Car Builder
            </span>
            <h1 className="text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
              Orzudagi mashinangizni{" "}
              <span className="text-primary">yarating</span> va{" "}
              <span className="text-primary">haydang</span>.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Kuzov, ranglar, g'ildiraklar va spoyler — hammasi sizning qo'lingizda.
              Mashinangizni 3D'da loyihalang, garajda saqlang va xohlagan paytda haydab ko'ring.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/build">
                <Button size="lg" className="gap-2">
                  Yaratishni boshlash <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/gallery">
                <Button size="lg" variant="outline">
                  Galereyaga kirish
                </Button>
              </Link>
            </div>
          </div>
          <div className="h-[420px] overflow-hidden rounded-3xl border border-border bg-card md:h-[520px]">
            <PreviewCanvas config={defaultCarConfig} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-24 md:grid-cols-3">
        {[
          { icon: Palette, title: "Cheksiz dizayn", text: "Har bir parametrni o'zgartirib o'ziga xos mashina yarating." },
          { icon: Gauge, title: "Erkin haydash", text: "Mashinangizni 3D sahnada klaviatura bilan haydab ko'ring." },
          { icon: Users, title: "Galereya", text: "Boshqalar yaratgan mashinalarni ko'ring va o'zingiznikini ulashing." },
        ].map((f) => (
          <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
