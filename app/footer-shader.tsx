"use client";

import { NeuroNoise } from "@paper-design/shaders-react";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const initialFrame = 12072.699999988079;
const loopDuration = 18_000;
const frameRange = 5400;
const shaderColors = {
  background: "#00000000",
  highlight: "#FFFFFF",
};

export function FooterShader() {
  const surface = useRef<HTMLDivElement>(null);
  const shader = useRef<ComponentRef<typeof NeuroNoise>>(null);
  const elapsed = useRef(0);
  const [canRender, setCanRender] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!surface.current) return;

    let checkedWebGL = false;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting || checkedWebGL) return;

      checkedWebGL = true;
      const context = document.createElement("canvas").getContext("webgl2");
      if (!context) return;

      context.getExtension("WEBGL_lose_context")?.loseContext();
      setCanRender(true);
    });

    observer.observe(surface.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!canRender || !visible || reducedMotion) return;

    let lastTime: number | undefined;
    let request = window.requestAnimationFrame(draw);

    function draw(time: number) {
      const mount = shader.current?.paperShaderMount;
      if (mount && lastTime !== undefined) {
        elapsed.current = (elapsed.current + Math.min(time - lastTime, 50)) % loopDuration;
        const phase = 2 * Math.PI * elapsed.current / loopDuration;
        // Reverse playback smoothly so each cycle meets at the original Paper frame.
        const frame = initialFrame + (1 - Math.cos(phase)) * frameRange / 2;
        mount.setFrame(frame);
      }

      lastTime = time;
      request = window.requestAnimationFrame(draw);
    }

    return () => window.cancelAnimationFrame(request);
  }, [canRender, visible, reducedMotion]);

  return (
    <div className="footer-art" ref={surface} aria-hidden="true">
      {canRender && (
        <NeuroNoise
          ref={shader}
          width="100%"
          height="100%"
          scale={0.55}
          speed={0}
          contrast={1}
          brightness={0}
          frame={initialFrame}
          colorBack={shaderColors.background}
          colorMid={shaderColors.highlight}
          colorFront={shaderColors.highlight}
          maxPixelCount={1_440_000}
        />
      )}
    </div>
  );
}
