import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { PreviewCanvas } from "@/components/car/PreviewCanvas";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { CarConfig } from "@/lib/car-config";
import { Play } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galereya — DreamGarage" },
      { name: "description", content: "Foydalanuvchilar yaratgan orzu mashinalari" },
    ],
  }),
  component: GalleryPage,
});

type CarRow = { id: string; name: string; config: CarConfig; created_at: string };

function GalleryPage() {
  const [cars, setCars] = useState<CarRow[] | null>(null);
  useEffect(() => {
    supabase
      .from("cars")
      .select("id,name,config,created_at")
      .eq("is_public", true)
      .order("created_at", { ascending: false })
      .limit(48)
      .then(({ data }) => setCars((data ?? []) as unknown as CarRow[]));
  }, []);

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold">Galereya</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Boshqalar yaratgan orzu mashinalarini ko'ring va haydab sinab ko'ring.
        </p>
        <div className="mt-8">
          {cars === null ? (
            <div className="text-muted-foreground">Yuklanmoqda...</div>
          ) : cars.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="text-muted-foreground">Hozircha ommaviy mashina yo'q.</p>
              <Link to="/build"><Button className="mt-4">Birinchisini yarating</Button></Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((c) => (
                <div key={c.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="h-56 bg-background">
                    <PreviewCanvas config={c.config} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{c.name}</h3>
                    <Link to="/drive/$carId" params={{ carId: c.id }}>
                      <Button className="mt-3 w-full gap-2"><Play className="h-4 w-4" /> Haydash</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
