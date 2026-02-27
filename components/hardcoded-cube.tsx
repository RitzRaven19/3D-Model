"use client";

import { RoundedBox } from "@react-three/drei";
import { GroupProps, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group, MathUtils } from "three";

type FaceKey = "px" | "nx" | "py" | "ny" | "pz" | "nz";

type GlyphSegment = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type CubletCell = {
  grid: [number, number, number];
  position: [number, number, number];
};

const GLYPHS: GlyphSegment[][] = [
  [
    { x: 0, y: 0.26, w: 0.26, h: 0.08 },
    { x: 0, y: 0, w: 0.48, h: 0.08 },
    { x: 0, y: -0.24, w: 0.28, h: 0.08 }
  ],
  [
    { x: -0.18, y: 0, w: 0.08, h: 0.5 },
    { x: 0.2, y: 0, w: 0.08, h: 0.5 },
    { x: 0.02, y: 0, w: 0.22, h: 0.08 }
  ],
  [
    { x: 0, y: 0.24, w: 0.44, h: 0.08 },
    { x: 0, y: -0.24, w: 0.44, h: 0.08 },
    { x: -0.18, y: 0, w: 0.08, h: 0.34 },
    { x: 0.18, y: 0, w: 0.08, h: 0.34 }
  ],
  [
    { x: -0.2, y: 0.18, w: 0.08, h: 0.44 },
    { x: 0.2, y: -0.18, w: 0.08, h: 0.44 },
    { x: 0, y: 0, w: 0.44, h: 0.08 }
  ],
  [
    { x: 0, y: 0.24, w: 0.28, h: 0.08 },
    { x: 0, y: 0, w: 0.4, h: 0.08 },
    { x: -0.22, y: -0.2, w: 0.08, h: 0.26 },
    { x: 0.22, y: -0.2, w: 0.08, h: 0.26 }
  ],
  [
    { x: 0, y: 0.26, w: 0.48, h: 0.08 },
    { x: 0, y: -0.26, w: 0.48, h: 0.08 },
    { x: 0, y: 0, w: 0.08, h: 0.56 }
  ],
  [
    { x: -0.2, y: 0.22, w: 0.08, h: 0.3 },
    { x: 0.2, y: 0.22, w: 0.08, h: 0.3 },
    { x: 0, y: 0.02, w: 0.46, h: 0.08 },
    { x: 0, y: -0.24, w: 0.22, h: 0.08 }
  ],
  [
    { x: -0.22, y: 0.22, w: 0.08, h: 0.28 },
    { x: 0.22, y: 0.22, w: 0.08, h: 0.28 },
    { x: -0.22, y: -0.22, w: 0.08, h: 0.28 },
    { x: 0.22, y: -0.22, w: 0.08, h: 0.28 },
    { x: 0, y: 0, w: 0.4, h: 0.08 }
  ]
];

function getFaceTransform(face: FaceKey, offset: number) {
  if (face === "px") {
    return {
      position: [offset, 0, 0] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number]
    };
  }

  if (face === "nx") {
    return {
      position: [-offset, 0, 0] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number]
    };
  }

  if (face === "py") {
    return {
      position: [0, offset, 0] as [number, number, number],
      rotation: [-Math.PI / 2, 0, 0] as [number, number, number]
    };
  }

  if (face === "ny") {
    return {
      position: [0, -offset, 0] as [number, number, number],
      rotation: [Math.PI / 2, 0, 0] as [number, number, number]
    };
  }

  if (face === "pz") {
    return {
      position: [0, 0, offset] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number]
    };
  }

  return {
    position: [0, 0, -offset] as [number, number, number],
    rotation: [0, Math.PI, 0] as [number, number, number]
  };
}

function pickGlyphIndex(face: FaceKey, grid: [number, number, number]) {
  const [gx, gy, gz] = grid;
  const seed = gx * 37 + gy * 23 + gz * 13 + face.charCodeAt(0) * 3 + face.charCodeAt(1);
  return Math.abs(seed) % GLYPHS.length;
}

function GlyphPanel({
  face,
  grid,
  cubletSize
}: {
  face: FaceKey;
  grid: [number, number, number];
  cubletSize: number;
}) {
  const panelSize = cubletSize * 0.7;
  const panelDepth = 0.035;
  const glyph = GLYPHS[pickGlyphIndex(face, grid)];
  const { position, rotation } = getFaceTransform(face, cubletSize / 2 + 0.012);

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[panelSize, panelSize, panelDepth]} radius={panelSize * 0.1} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#e8e2d7" roughness={0.95} metalness={0.01} />
      </RoundedBox>
      {glyph.map((segment, index) => (
        <mesh
          key={`${face}-${index}`}
          position={[segment.x * panelSize * 0.8, segment.y * panelSize * 0.8, panelDepth / 2 + 0.004]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[segment.w * panelSize, segment.h * panelSize, 0.011]} />
          <meshStandardMaterial color="#b8b0a0" roughness={0.9} metalness={0.02} />
        </mesh>
      ))}
    </group>
  );
}

function Cublet({ cell, cubletSize }: { cell: CubletCell; cubletSize: number }) {
  const [gx, gy, gz] = cell.grid;
  const faces: FaceKey[] = [];

  if (gx === 1) faces.push("px");
  if (gx === -1) faces.push("nx");
  if (gy === 1) faces.push("py");
  if (gy === -1) faces.push("ny");
  if (gz === 1) faces.push("pz");
  if (gz === -1) faces.push("nz");

  return (
    <group position={cell.position}>
      <RoundedBox args={[cubletSize, cubletSize, cubletSize]} radius={cubletSize * 0.12} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color="#f2ede2" roughness={0.87} metalness={0.02} />
      </RoundedBox>
      {faces.map((face) => (
        <GlyphPanel key={`${face}-${gx}-${gy}-${gz}`} face={face} grid={cell.grid} cubletSize={cubletSize} />
      ))}
    </group>
  );
}

export function HardcodedCube(props: GroupProps) {
  const cubeRef = useRef<Group>(null);
  const cubletSize = 0.94;
  const spacing = 1.07;

  const cells = useMemo(() => {
    const output: CubletCell[] = [];

    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          if (Math.abs(x) !== 1 && Math.abs(y) !== 1 && Math.abs(z) !== 1) {
            continue;
          }

          output.push({
            grid: [x, y, z],
            position: [x * spacing, y * spacing, z * spacing]
          });
        }
      }
    }

    return output;
  }, [spacing]);

  useFrame((state, delta) => {
    if (!cubeRef.current) {
      return;
    }

    cubeRef.current.rotation.y += delta * 0.18;
    cubeRef.current.rotation.x = MathUtils.lerp(
      cubeRef.current.rotation.x,
      -0.26 + Math.sin(state.clock.elapsedTime * 0.35) * 0.06,
      0.04
    );
    cubeRef.current.rotation.z = MathUtils.lerp(
      cubeRef.current.rotation.z,
      Math.sin(state.clock.elapsedTime * 0.22) * 0.03,
      0.04
    );
  });

  return (
    <group ref={cubeRef} {...props}>
      {cells.map((cell) => (
        <Cublet key={`${cell.grid[0]}-${cell.grid[1]}-${cell.grid[2]}`} cell={cell} cubletSize={cubletSize} />
      ))}
    </group>
  );
}
