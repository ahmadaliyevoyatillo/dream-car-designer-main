import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { presets, type CarConfig } from "@/lib/car-config";

type Props = {
  config: CarConfig;
  onChange: (c: CarConfig) => void;
};

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <Label className="text-sm text-muted-foreground">{label}</Label>
      <Input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-16 cursor-pointer rounded-md border-border bg-transparent p-1"
      />
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step = 0.01,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm text-muted-foreground">{label}</Label>
        <span className="text-xs tabular-nums text-muted-foreground">{value.toFixed(2)}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(v) => onChange(v[0])}
      />
    </div>
  );
}

export function Builder({ config, onChange }: Props) {
  const set = <K extends keyof CarConfig>(k: K, v: CarConfig[K]) =>
    onChange({ ...config, [k]: v });

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-5">
      <section>
        <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Andoza</h3>
        <div className="grid grid-cols-2 gap-2">
          {presets.map((p) => (
            <Button
              key={p.name}
              variant="outline"
              size="sm"
              onClick={() => onChange(p.config)}
            >
              {p.name}
            </Button>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Ranglar</h3>
        <ColorField label="Kuzov" value={config.bodyColor} onChange={(v) => set("bodyColor", v)} />
        <ColorField label="Tom" value={config.roofColor} onChange={(v) => set("roofColor", v)} />
        <ColorField label="G'ildirak" value={config.wheelColor} onChange={(v) => set("wheelColor", v)} />
        <ColorField label="Faralar" value={config.headlightColor} onChange={(v) => set("headlightColor", v)} />
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Kuzov shakli</h3>
        <SliderField label="Uzunlik" value={config.bodyLength} min={3} max={5.2} onChange={(v) => set("bodyLength", v)} />
        <SliderField label="Kenglik" value={config.bodyWidth} min={1.4} max={2.3} onChange={(v) => set("bodyWidth", v)} />
        <SliderField label="Balandlik" value={config.bodyHeight} min={0.5} max={1.2} onChange={(v) => set("bodyHeight", v)} />
        <SliderField label="Metalik" value={config.metallic} min={0} max={1} onChange={(v) => set("metallic", v)} />
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Tom (Salon)</h3>
        <SliderField label="Tom balandligi" value={config.roofHeight} min={0.3} max={0.95} onChange={(v) => set("roofHeight", v)} />
        <SliderField label="Tom uzunligi" value={config.roofLength} min={0.3} max={0.85} onChange={(v) => set("roofLength", v)} />
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary">G'ildiraklar</h3>
        <SliderField label="Radius" value={config.wheelRadius} min={0.3} max={0.65} onChange={(v) => set("wheelRadius", v)} />
        <SliderField label="Qalinlik" value={config.wheelThickness} min={0.15} max={0.4} onChange={(v) => set("wheelThickness", v)} />
      </section>

      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Spoyler</h3>
        <div className="flex items-center justify-between">
          <Label>Spoyler qo'shilsinmi?</Label>
          <Switch checked={config.spoiler} onCheckedChange={(v) => set("spoiler", v)} />
        </div>
        {config.spoiler && (
          <ColorField
            label="Spoyler rangi"
            value={config.spoilerColor}
            onChange={(v) => set("spoilerColor", v)}
          />
        )}
      </section>
    </div>
  );
}
