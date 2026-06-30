import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { PreviewCanvas } from "@/components/car/PreviewCanvas";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { CarConfig } from "@/lib/car-config";
import { toast } from "sonner";
import { Play, Trash2, Plus } from "lucide-react";

export const Route = createFileRoute("/_authenticated/garage")({
  head: () => ({ meta: [{ title: "Garajim — DreamGarage" }] }),
  component: GaragePage,
});

type CarRow = { id: string; name: string; config: CarConfig; is_public: boolean; created_at: string };

function GaragePage() {
  const router = useRouter();
  const [cars, setCars] = useState<CarRow[] | null>(null);

  const load = async () => {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const { data, error } = await supabase
      .from("cars")
      .select("id,name,config,is_public,created_at")
      .eq("user_id", u.user.id)
      .order("created_at", { ascending: false });
    if (error) {
      toast.error(error.message);
      return;
    }
    setCars((data ?? []) as unknown as CarRow[]);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Mashinani o'chirishni xohlaysizmi?")) return;
    const { error } = await supabase.from("cars").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("O'chirildi");
    load();
  };

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold">Garajim</h1>
            <p className="mt-1 text-sm text-muted-foreground">Yaratgan mashinalaringiz</p>
          </div>
          <Link to="/build">
            <Button className="gap-2"><Plus className="h-4 w-4" /> Yangi mashina</Button>
          </Link>
        </div>

        {cars === null ? (
          <div className="text-muted-foreground">Yuklanmoqda...</div>
        ) : cars.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">Hozircha mashina yo'q</p>
            <Link to="/build">
              <Button className="mt-4">Birinchisini yarating</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((c) => (
              <div key={c.id} className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="h-56 bg-background">
                  <PreviewCanvas config={c.config} />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold">{c.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {c.is_public ? "Ommaviy" : "Shaxsiy"}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(c.id)}
                      className="rounded-md p-2 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <Button
                    className="mt-3 w-full gap-2"
                    onClick={() => router.navigate({ to: "/drive/$carId", params: { carId: c.id } })}
                  >
                    <Play className="h-4 w-4" /> Haydash
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
