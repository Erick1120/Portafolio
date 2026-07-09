import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleSection() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  return (
    <div style={{ position: "relative", background: "transparent", zIndex: 1 }}>
      {init && (
        <Particles
          id="tsparticles"
          options={{
            background: {
              color: { value: "transparent" },
            },
            particles: {
              number: {
                value: 60,
                limit: 80,
              },
              color: { value: "#6366f1" },
              links: {
                enable: true,
                color: "#8b5cf6",
                opacity: 0.25,
                distance: 150,
              },
              move: { enable: true, speed: 1.5 },
              opacity: { value: 0.6 },
              size: { value: { min: 1, max: 3 } },
            },
          }}
        />
      )}

      {/* Tu contenido */}
    </div>
  );
}
