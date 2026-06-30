import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Builder } from "@/components/car/Builder";
import { PreviewCanvas } from "@/components/car/PreviewCanvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { defaultCarConfig, type CarConfig } from "@/lib/car-config";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Save, Play } from "lucide-react";

export const Route = createFileRoute("/_authenticated/build")({
  head: () => ({ meta: [{ title: "Yaratish — DreamGarage" }] }),
  component: BuildPage,
});

function BuildPage() {
  const router = useRouter();
  const [config, setConfig] = useState<CarConfig>(defaultCarConfig);
  const [name, setName] = useState("Mening orzu mashinam");
  const [isPublic, setIsPublic] = useState(true);
  const [saving, setSaving] = useState(false);

  const save = async (thenDrive: boolean) => {
    setSaving(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Avtorizatsiyadan o'ting");
      const { data, error } = await supabase
        .from("cars")
        .insert({
          user_id: u.user.id,
          name,
          is_public: isPublic,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          config: config as any,
        })
        .select("id")
        .single();
      if (error) throw error;
      toast.success("Mashina saqlandi!");
      if (thenDrive && data) {
        router.navigate({ to: "/drive/$carId", params: { carId: data.id } });
      } else {
        router.navigate({ to: "/garage" });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen flex-col">
      <Nav />
      <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-[1fr_360px]">
        <div className="relative bg-card">
          <PreviewCanvas config={config} />
          <div className="absolute left-4 top-4 right-4 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-background/80 p-3 backdrop-blur">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mashina nomi"
              className="max-w-xs"
            />
            <div className="flex items-center gap-2">
              <Switch id="public" checked={isPublic} onCheckedChange={setIsPublic} />
              <Label htmlFor="public" className="text-sm">Galereyada ko'rsatilsin</Label>
            </div>
            <div className="ml-auto flex gap-2">
              <Button variant="outline" onClick={() => save(false)} disabled={saving} className="gap-2">
                <Save className="h-4 w-4" /> Saqlash
              </Button>
              <Button onClick={() => save(true)} disabled={saving} className="gap-2">
                <Play className="h-4 w-4" /> Saqlab haydash
              </Button>
            </div>
          </div>
        </div>
        <aside className="border-t border-border bg-background lg:border-l lg:border-t-0">
          <Builder config={config} onChange={setConfig} />
        </aside>
      </div>
    </div>
  );
}
