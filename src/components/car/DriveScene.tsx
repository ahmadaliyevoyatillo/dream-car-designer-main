import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Sky } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Car3D } from "./Car3D";
import type { CarConfig } from "@/lib/car-config";

function useKeys() {
  const keys = useRef<Record<string, boolean>>({});
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.code] = true;
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
  return keys;
}

function CarRig({
  config,
  onSpeed,
}: {
  config: CarConfig;
  onSpeed: (s: number) => void;
}) {
  const group = useRef<THREE.Group>(null!);
  const keys = useKeys();
  const speed = useRef(0);
  const heading = useRef(0);
  const { camera } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const k = keys.current;
    const accel = (k["KeyW"] || k["ArrowUp"] ? 1 : 0) - (k["KeyS"] || k["ArrowDown"] ? 1 : 0);
    const steer = (k["KeyA"] || k["ArrowLeft"] ? 1 : 0) - (k["KeyD"] || k["ArrowRight"] ? 1 : 0);
    const brake = k["Space"] ? 1 : 0;

    const maxSpeed = 28;
    speed.current += accel * 18 * dt;
    speed.current *= 1 - 0.6 * dt; // drag
    if (brake) speed.current *= 1 - 3 * dt;
    speed.current = Math.max(-maxSpeed * 0.5, Math.min(maxSpeed, speed.current));

    if (Math.abs(speed.current) > 0.1) {
      heading.current += steer * 1.6 * dt * (speed.current / maxSpeed);
    }

    const dx = Math.cos(heading.current) * speed.current * dt;
    const dz = -Math.sin(heading.current) * speed.current * dt;
    g.position.x += dx;
    g.position.z += dz;
    g.rotation.y = heading.current;

    onSpeed(speed.current);

    // Chase camera
    const camOffset = new THREE.Vector3(
      -Math.cos(heading.current) * 8,
      4.5,
      Math.sin(heading.current) * 8,
    );
    const target = new THREE.Vector3(g.position.x, g.position.y + 1, g.position.z);
    camera.position.lerp(target.clone().add(camOffset), 0.08);
    camera.lookAt(target);
  });

  return (
    <group ref={group}>
      <Car3D config={config} />
    </group>
  );
}

function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color="#2a3140" />
      </mesh>
      {/* Road grid lines */}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh
          key={`x${i}`}
          position={[(i - 20) * 10, 0.01, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.1, 400]} />
          <meshBasicMaterial color="#3b4456" />
        </mesh>
      ))}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh
          key={`z${i}`}
          position={[0, 0.01, (i - 20) * 10]}
          rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        >
          <planeGeometry args={[0.1, 400]} />
          <meshBasicMaterial color="#3b4456" />
        </mesh>
      ))}
    </>
  );
}

function Cones() {
  const positions = useMemo(() => {
    const arr: [number, number, number][] = [];
    // simple oval track of cones
    for (let i = 0; i < 60; i++) {
      const t = (i / 60) * Math.PI * 2;
      arr.push([Math.cos(t) * 35, 0, Math.sin(t) * 22]);
      arr.push([Math.cos(t) * 48, 0, Math.sin(t) * 30]);
    }
    return arr;
  }, []);
  return (
    <>
      {positions.map((p, i) => (
        <mesh key={i} position={[p[0], 0.5, p[2]]} castShadow>
          <coneGeometry args={[0.35, 1, 12]} />
          <meshStandardMaterial color="#ff7a00" emissive="#ff5500" emissiveIntensity={0.2} />
        </mesh>
      ))}
    </>
  );
}

export function DriveScene({ config }: { config: CarConfig }) {
  const [speed, setSpeed] = useState(0);
  return (
    <div className="relative h-full w-full">
      <Canvas shadows camera={{ position: [-8, 5, 0], fov: 55 }} dpr={[1, 2]}>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[20, 30, 10]}
          intensity={1.3}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <Environment preset="sunset" />
        <Ground />
        <Cones />
        <CarRig config={config} onSpeed={setSpeed} />
      </Canvas>

      <div className="pointer-events-none absolute left-4 top-4 rounded-xl bg-card/80 px-4 py-3 text-sm backdrop-blur">
        <div className="font-semibold text-foreground">Boshqaruv</div>
        <div className="text-muted-foreground">W / ↑ — gaz</div>
        <div className="text-muted-foreground">S / ↓ — orqa</div>
        <div className="text-muted-foreground">A D / ← → — burilish</div>
        <div className="text-muted-foreground">Space — tormoz</div>
      </div>

      <div className="pointer-events-none absolute bottom-6 right-6 rounded-2xl bg-card/85 px-6 py-3 text-right backdrop-blur">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Tezlik</div>
        <div className="text-3xl font-bold tabular-nums text-primary">
          {Math.abs(Math.round(speed * 3.6))} <span className="text-sm text-muted-foreground">km/h</span>
        </div>
      </div>
    </div>
  );
}
