import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DriveScene } from "@/components/car/DriveScene";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import type { CarConfig } from "@/lib/car-config";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/drive/$carId")({
  head: () => ({ meta: [{ title: "Haydash — DreamGarage" }] }),
  component: DrivePage,
});

function DrivePage() {
  const { carId } = useParams({ from: "/drive/$carId" });
  const [car, setCar] = useState<{ name: string; config: CarConfig } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from("cars")
      .select("name,config")
      .eq("id", carId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else if (!data) setError("Mashina topilmadi");
        else setCar(data as unknown as { name: string; config: CarConfig });
      });
  }, [carId]);

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div className="text-center">
          <p className="text-muted-foreground">{error}</p>
          <Link to="/gallery"><Button className="mt-4">Galereyaga</Button></Link>
        </div>
      </div>
    );
  }

  if (!car) {
    return <div className="grid min-h-screen place-items-center text-muted-foreground">Yuklanmoqda...</div>;
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <DriveScene config={car.config} />
      <div className="absolute right-4 top-4 z-10 flex items-center gap-3">
        <div className="rounded-xl bg-card/85 px-4 py-2 text-sm font-semibold backdrop-blur">
          {car.name}
        </div>
        <Link to="/gallery">
          <Button variant="outline" size="sm" className="gap-1 bg-card/85 backdrop-blur">
            <ArrowLeft className="h-4 w-4" /> Chiqish
          </Button>
        </Link>
      </div>
    </div>
  );
}
