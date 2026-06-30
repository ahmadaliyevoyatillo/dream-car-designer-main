export type CarConfig = {
  bodyColor: string;
  bodyLength: number; // 3 - 5
  bodyWidth: number; // 1.4 - 2.2
  bodyHeight: number; // 0.5 - 1.1
  roofColor: string;
  roofHeight: number; // 0.3 - 0.9
  roofLength: number; // 0.3 - 0.9 (fraction of body)
  wheelColor: string;
  wheelRadius: number; // 0.3 - 0.6
  wheelThickness: number; // 0.15 - 0.35
  spoiler: boolean;
  spoilerColor: string;
  headlightColor: string;
  metallic: number; // 0 - 1
};

export const defaultCarConfig: CarConfig = {
  bodyColor: "#ff3b1f",
  bodyLength: 4,
  bodyWidth: 1.8,
  bodyHeight: 0.7,
  roofColor: "#1a1a1a",
  roofHeight: 0.55,
  roofLength: 0.55,
  wheelColor: "#111111",
  wheelRadius: 0.45,
  wheelThickness: 0.25,
  spoiler: false,
  spoilerColor: "#1a1a1a",
  headlightColor: "#fff8c2",
  metallic: 0.7,
};

export const presets: { name: string; config: CarConfig }[] = [
  { name: "Klassik", config: defaultCarConfig },
  {
    name: "Sport",
    config: {
      ...defaultCarConfig,
      bodyColor: "#ffcc00",
      bodyLength: 4.4,
      bodyHeight: 0.55,
      roofHeight: 0.4,
      roofLength: 0.45,
      wheelRadius: 0.5,
      spoiler: true,
      metallic: 0.9,
    },
  },
  {
    name: "SUV",
    config: {
      ...defaultCarConfig,
      bodyColor: "#1f6feb",
      bodyLength: 4.6,
      bodyWidth: 2.1,
      bodyHeight: 1.0,
      roofHeight: 0.85,
      roofLength: 0.7,
      wheelRadius: 0.55,
      wheelThickness: 0.3,
    },
  },
  {
    name: "Muscle",
    config: {
      ...defaultCarConfig,
      bodyColor: "#0e0e0e",
      bodyLength: 4.6,
      bodyWidth: 2.0,
      bodyHeight: 0.75,
      roofColor: "#0e0e0e",
      roofHeight: 0.6,
      wheelRadius: 0.52,
      wheelThickness: 0.32,
      spoiler: true,
      spoilerColor: "#0e0e0e",
      metallic: 0.6,
    },
  },
];
