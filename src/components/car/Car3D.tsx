import { useMemo } from "react";
import * as THREE from "three";
import type { CarConfig } from "@/lib/car-config";

type Props = {
  config: CarConfig;
  castShadow?: boolean;
};

// Parametric car built from primitives. Rendered inside a parent group so
// the chassis sits with wheels touching the ground (y = 0).
export function Car3D({ config, castShadow = true }: Props) {
  const c = config;
  const wheelY = c.wheelRadius;
  const bodyY = wheelY + c.bodyHeight / 2;
  const roofY = wheelY + c.bodyHeight + c.roofHeight / 2;
  const wheelXOffset = c.bodyLength / 2 - c.wheelRadius - 0.2;
  const wheelZOffset = c.bodyWidth / 2 + c.wheelThickness / 2 - 0.05;

  const bodyMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: c.bodyColor,
        metalness: c.metallic,
        roughness: 0.35,
      }),
    [c.bodyColor, c.metallic],
  );
  const roofMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: c.roofColor,
        metalness: c.metallic * 0.6,
        roughness: 0.4,
      }),
    [c.roofColor, c.metallic],
  );
  const wheelMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: c.wheelColor,
        metalness: 0.2,
        roughness: 0.8,
      }),
    [c.wheelColor],
  );

  const wheels = [
    [wheelXOffset, wheelY, wheelZOffset],
    [wheelXOffset, wheelY, -wheelZOffset],
    [-wheelXOffset, wheelY, wheelZOffset],
    [-wheelXOffset, wheelY, -wheelZOffset],
  ] as const;

  const roofWidth = c.bodyWidth * 0.85;
  const roofLengthAbs = c.bodyLength * c.roofLength;

  return (
    <group>
      {/* Body */}
      <mesh
        position={[0, bodyY, 0]}
        castShadow={castShadow}
        receiveShadow
        material={bodyMaterial}
      >
        <boxGeometry args={[c.bodyLength, c.bodyHeight, c.bodyWidth]} />
      </mesh>

      {/* Roof / cabin */}
      <mesh
        position={[c.bodyLength * 0.05, roofY, 0]}
        castShadow={castShadow}
        material={roofMaterial}
      >
        <boxGeometry args={[roofLengthAbs, c.roofHeight, roofWidth]} />
      </mesh>

      {/* Windshield hint */}
      <mesh
        position={[c.bodyLength * 0.05, roofY, 0]}
        castShadow={false}
      >
        <boxGeometry args={[roofLengthAbs * 0.98, c.roofHeight * 0.7, roofWidth * 1.005]} />
        <meshStandardMaterial
          color="#0a1420"
          metalness={0.9}
          roughness={0.05}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Headlights */}
      <mesh position={[c.bodyLength / 2 + 0.01, bodyY + 0.05, c.bodyWidth / 2 - 0.25]}>
        <boxGeometry args={[0.05, 0.18, 0.35]} />
        <meshStandardMaterial
          color={c.headlightColor}
          emissive={c.headlightColor}
          emissiveIntensity={0.8}
        />
      </mesh>
      <mesh position={[c.bodyLength / 2 + 0.01, bodyY + 0.05, -c.bodyWidth / 2 + 0.25]}>
        <boxGeometry args={[0.05, 0.18, 0.35]} />
        <meshStandardMaterial
          color={c.headlightColor}
          emissive={c.headlightColor}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Tail lights */}
      <mesh position={[-c.bodyLength / 2 - 0.01, bodyY + 0.05, c.bodyWidth / 2 - 0.25]}>
        <boxGeometry args={[0.05, 0.15, 0.3]} />
        <meshStandardMaterial color="#ff2222" emissive="#ff2222" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-c.bodyLength / 2 - 0.01, bodyY + 0.05, -c.bodyWidth / 2 + 0.25]}>
        <boxGeometry args={[0.05, 0.15, 0.3]} />
        <meshStandardMaterial color="#ff2222" emissive="#ff2222" emissiveIntensity={0.6} />
      </mesh>

      {/* Spoiler */}
      {c.spoiler && (
        <group>
          <mesh
            position={[-c.bodyLength / 2 + 0.2, bodyY + c.bodyHeight / 2 + 0.05, c.bodyWidth / 2 - 0.3]}
            castShadow={castShadow}
          >
            <boxGeometry args={[0.1, 0.3, 0.1]} />
            <meshStandardMaterial color={c.spoilerColor} metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh
            position={[-c.bodyLength / 2 + 0.2, bodyY + c.bodyHeight / 2 + 0.05, -c.bodyWidth / 2 + 0.3]}
            castShadow={castShadow}
          >
            <boxGeometry args={[0.1, 0.3, 0.1]} />
            <meshStandardMaterial color={c.spoilerColor} metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh
            position={[-c.bodyLength / 2 + 0.2, bodyY + c.bodyHeight / 2 + 0.22, 0]}
            castShadow={castShadow}
          >
            <boxGeometry args={[0.4, 0.06, c.bodyWidth * 0.9]} />
            <meshStandardMaterial color={c.spoilerColor} metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      )}

      {/* Wheels */}
      {wheels.map((pos, i) => (
        <group key={i} position={pos as unknown as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow={castShadow} material={wheelMaterial}>
            <cylinderGeometry args={[c.wheelRadius, c.wheelRadius, c.wheelThickness, 24]} />
          </mesh>
          {/* hub */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, pos[2] > 0 ? 0.01 : -0.01]}>
            <cylinderGeometry args={[c.wheelRadius * 0.45, c.wheelRadius * 0.45, c.wheelThickness + 0.02, 16]} />
            <meshStandardMaterial color="#888" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
