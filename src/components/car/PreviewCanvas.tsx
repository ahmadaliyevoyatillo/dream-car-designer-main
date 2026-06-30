import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";
import { Car3D } from "./Car3D";
import type { CarConfig } from "@/lib/car-config";

export function PreviewCanvas({ config }: { config: CarConfig }) {
  return (
    <Canvas shadows camera={{ position: [6, 4, 7], fov: 40 }} dpr={[1, 2]}>
      <color attach="background" args={["#0b0f17"]} />
      <fog attach="fog" args={["#0b0f17", 14, 30]} />
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[8, 10, 6]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <Environment preset="city" />
      <Car3D config={config} />
      <ContactShadows position={[0, 0, 0]} opacity={0.5} blur={2.4} far={10} />
      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2.1}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
