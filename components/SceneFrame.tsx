"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const BreathingWorld = dynamic(
  () => import("./BreathingWorld").then((module) => module.BreathingWorld),
  { ssr: false },
);

export type SceneVariant =
  | "home"
  | "classes"
  | "styles"
  | "teachers"
  | "stay"
  | "reviews"
  | "faq"
  | "contact";

type SceneFrameProps = {
  variant: SceneVariant;
  image: string;
  imageAlt: string;
  selected?: number;
  onSelect?: (index: number) => void;
  className?: string;
};

export function SceneFrame({
  variant,
  image,
  imageAlt,
  selected = 0,
  onSelect,
  className = "",
}: SceneFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = document.createElement("canvas");
    setWebgl(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const visibility = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );

    visibility.observe(frame);
    return () => visibility.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={`scene-frame ${className}`} data-scene={variant}>
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 1023px) 150vw, 100vw"
        className={`scene-fallback ${webgl && !reducedMotion ? "is-covered" : ""}`}
        priority={variant === "home"}
      />
      {webgl && !reducedMotion ? (
        <div className="scene-canvas">
          <BreathingWorld
            variant={variant}
            selected={selected}
            active={visible}
            onSelect={onSelect}
          />
        </div>
      ) : null}
      <span className="scene-corner" aria-hidden="true" />
    </div>
  );
}
