"use client";

import { ContactShadows, Environment, Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import { HardcodedCube } from "@/components/hardcoded-cube";

export function VerilexHero() {
  return (
    <main className="narrative-surface grain-overlay min-h-[180vh]">
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-10">
        <div className="pointer-events-auto text-[11px] uppercase tracking-[0.34em] text-[#f5f3ed]/85">VeriLex Science</div>
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-[#f4f0e6]/35 bg-[#f4f0e6]/10 px-4 py-2 text-[10px] uppercase tracking-[0.22em] text-[#f7f4ee]"
        >
          Contact Us
        </button>
      </header>

      <section className="relative flex min-h-screen items-center px-6 pb-14 pt-28 md:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.2, 0.65, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.32em] text-[#f2efe5]/70">Element</p>
            <h1 className="text-4xl font-semibold leading-[0.95] text-[#f3f1ea] md:text-6xl">
              3D Cube Hero Section
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#e9e5da]/78 md:text-base">
              A hard-coded modular intelligence cube with matte ceramic surfaces, soft shadows, and controlled HDR
              light response. Built for the VeriLex launch narrative.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.2, 0.65, 0.3, 1], delay: 0.15 }}
            className="relative h-[430px] overflow-hidden rounded-[2.4rem] border border-[#f4f0e5]/20 bg-[#0f130f]/35 shadow-cube md:h-[540px]"
          >
            <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
              <fog attach="fog" args={["#2a3026", 8, 22]} />
              <PerspectiveCamera makeDefault position={[6, 4.7, 6.4]} fov={33} />
              <ambientLight intensity={0.5} />
              <hemisphereLight args={["#ffffff", "#778064", 0.55]} />
              <spotLight
                position={[8, 12, 6]}
                intensity={2.5}
                angle={0.34}
                penumbra={1}
                castShadow
                shadow-mapSize={[2048, 2048]}
              />
              <pointLight position={[-6, -2, -5]} intensity={0.42} color="#8c9672" />
              <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.3}>
                <HardcodedCube position={[0, -0.1, 0]} />
              </Float>
              <ContactShadows position={[0, -2.45, 0]} opacity={0.45} scale={10} blur={2.3} far={4.6} />
              <Environment preset="studio" />
            </Canvas>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(255,255,255,0.24),transparent_36%),radial-gradient(circle_at_78%_72%,rgba(180,201,145,0.18),transparent_48%)]" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 pt-8 text-[#1f271f] md:grid-cols-3 md:px-10 lg:px-14">
        {[
          {
            title: "GPU Native",
            description: "Built on React Three Fiber + Three.js for reliable hardware-accelerated rendering."
          },
          {
            title: "Matte Material Control",
            description: "Each cublet uses tuned roughness and panel geometry for premium ceramic behavior."
          },
          {
            title: "Animation Ready",
            description: "Scene structure supports future transitions from cube hero to dashboard architecture."
          }
        ].map((item) => (
          <article key={item.title} className="rounded-3xl border border-black/10 bg-white/60 p-6 backdrop-blur-sm">
            <h2 className="text-sm uppercase tracking-[0.18em] text-[#44503e]">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2a322a]">{item.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
