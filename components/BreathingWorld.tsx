"use client";

import { Suspense, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { classPasses, teachers } from "@/lib/content";
import type { SceneVariant } from "./SceneFrame";

type WorldProps = {
  variant: SceneVariant;
  selected: number;
  active: boolean;
  onSelect?: (index: number) => void;
};

type V3 = [number, number, number];

type PhotoCardProps = {
  src: string;
  position: V3;
  rotation?: V3;
  width?: number;
  maxHeight?: number;
  selected?: boolean;
  onSelect?: () => void;
  frame?: string;
};

function PhotoCard({
  src,
  position,
  rotation = [0, 0, 0],
  width = 4,
  maxHeight = 4.8,
  selected = false,
  onSelect,
  frame = "#b89a70",
}: PhotoCardProps) {
  const texture = useTexture(src);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const image = texture.image as HTMLImageElement;
  const aspect = image.width / image.height;
  const height = Math.min(maxHeight, width / aspect);
  const fittedWidth = height * aspect;

  return (
    <group
      position={position}
      rotation={rotation}
      scale={selected ? 1.035 : 1}
      onClick={onSelect ? (event) => { event.stopPropagation(); onSelect(); } : undefined}
      onPointerOver={onSelect ? () => { document.body.style.cursor = "pointer"; } : undefined}
      onPointerOut={onSelect ? () => { document.body.style.cursor = ""; } : undefined}
    >
      <mesh position={[0, 0, -0.1]} castShadow>
        <boxGeometry args={[fittedWidth + 0.14, height + 0.14, 0.18]} />
        <meshStandardMaterial color={selected ? "#f3ebdd" : frame} roughness={0.76} />
      </mesh>
      <mesh>
        <planeGeometry args={[fittedWidth, height]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function PhotoBackdrop({ src }: { src: string }) {
  const texture = useTexture(src);
  const backdrop = useMemo(() => texture.clone(), [texture]);
  useEffect(() => {
    backdrop.needsUpdate = true;
    return () => backdrop.dispose();
  }, [backdrop]);
  const image = texture.image as HTMLImageElement;
  const imageAspect = image.width / image.height;
  const planeAspect = 10.8 / 7.5;

  if (imageAspect > planeAspect) {
    backdrop.repeat.x = planeAspect / imageAspect;
    backdrop.offset.x = (1 - backdrop.repeat.x) / 2;
  } else {
    backdrop.repeat.y = imageAspect / planeAspect;
    backdrop.offset.y = (1 - backdrop.repeat.y) / 2;
  }

  return (
    <mesh position={[0, 0, -3.4]}>
      <planeGeometry args={[10.8, 7.5]} />
      <meshBasicMaterial map={backdrop} toneMapped={false} />
    </mesh>
  );
}

function PhotoDeck({
  images,
  selected,
  onSelect,
  width = 4.5,
  maxHeight = 5.25,
  spread = 1.45,
}: {
  images: readonly string[];
  selected: number;
  onSelect?: (index: number) => void;
  width?: number;
  maxHeight?: number;
  spread?: number;
}) {
  return (
    <>
      {images.map((src, index) => {
        const relative = index - selected;
        const distance = Math.abs(relative);
        return (
          <PhotoCard
            key={src}
            src={src}
            width={width}
            maxHeight={maxHeight}
            position={[relative * spread, distance * 0.1, 0.9 - distance * 1.15]}
            rotation={[0, relative * -0.16, relative * -0.025]}
            selected={selected === index}
            onSelect={onSelect ? () => onSelect(index) : undefined}
          />
        );
      })}
    </>
  );
}

function HomeScene() {
  return (
    <>
      <PhotoCard src="/media/hero-shala.webp" width={4.4} maxHeight={4.55} position={[0.55, 0.25, -0.2]} rotation={[0, -0.1, 0.015]} />
      <PhotoCard src="/media/garden.webp" width={2.45} maxHeight={2.45} position={[-2.35, -1.35, 1.25]} rotation={[0, 0.24, -0.055]} selected />
      <PhotoCard src="/media/bungalow.webp" width={2.25} maxHeight={2.35} position={[2.55, -1.3, 1]} rotation={[0, -0.22, 0.045]} />
    </>
  );
}

function ClassesScene({ selected, onSelect }: { selected: number; onSelect?: (index: number) => void }) {
  const passPhotos = [
    "/media/hero-shala.webp",
    "/media/garden.webp",
    "/media/stay.webp",
    "/media/jenny.webp",
    "/media/chandra.webp",
    "/media/class-space.webp",
  ];

  return (
    <>
      <PhotoCard src="/media/garden.webp" width={3.75} position={[1.85, 0.55, -0.8]} rotation={[0, -0.2, 0.025]} />
      <PhotoCard src="/media/schedule.webp" width={3} maxHeight={4.85} position={[-1.25, 0.3, 0.45]} rotation={[0, 0.13, -0.02]} selected />
      {classPasses.map((item, index) => (
        <PhotoCard
          key={item.id}
          src={passPhotos[index]}
          width={0.76}
          maxHeight={0.9}
          position={[(index - 2.5) * 0.98, selected === index ? -2.18 : -2.35, 1.35]}
          rotation={[0, 0, (index - 2.5) * 0.025]}
          selected={selected === index}
          onSelect={onSelect ? () => onSelect(index) : undefined}
        />
      ))}
    </>
  );
}

function TeachersScene({ selected }: { selected: number }) {
  return (
    <>
      <PhotoCard
        src={selected === 0 ? "/media/hero-shala.webp" : "/media/garden.webp"}
        width={3.65}
        position={[-1.85, 0.55, -1.15]}
        rotation={[0, 0.22, -0.035]}
      />
      <PhotoCard
        src={teachers[selected].image}
        width={4.15}
        maxHeight={5.35}
        position={[0.45, 0, 0.65]}
        rotation={[0, -0.1, 0.015]}
        selected
      />
      <PhotoCard
        src="/media/garden.webp"
        width={1.95}
        maxHeight={2.1}
        position={[2.5, 1.55, -0.55]}
        rotation={[0, -0.25, 0.04]}
      />
    </>
  );
}

function ContactScene() {
  return (
    <>
      <PhotoCard src="/media/garden.webp" width={4.85} maxHeight={4.8} position={[0.35, 0.35, 0]} rotation={[0, -0.12, 0.01]} selected />
      <PhotoCard src="/media/bungalow.webp" width={2.3} maxHeight={2.35} position={[-2.3, -1.35, 1.1]} rotation={[0, 0.24, -0.05]} />
      <PhotoCard src="/media/shala.webp" width={2.15} maxHeight={2.25} position={[2.55, -1.25, 0.85]} rotation={[0, -0.24, 0.045]} />
    </>
  );
}

function backdropFor(variant: SceneVariant, selected: number) {
  if (variant === "styles") {
    return ["/media/hero-shala.webp", "/media/stay.webp", "/media/jenny.webp", "/media/garden.webp"][selected];
  }
  const backdrops: Record<Exclude<SceneVariant, "styles">, string> = {
    home: "/media/garden.webp",
    classes: "/media/garden.webp",
    teachers: "/media/class-space.webp",
    stay: "/media/garden.webp",
    reviews: "/media/stay.webp",
    faq: "/media/class-space.webp",
    contact: "/media/pool.webp",
  };
  return backdrops[variant];
}

function World({ variant, selected, onSelect }: Omit<WorldProps, "active">) {
  return (
    <group position={[0, 0.15, 0]}>
      <PhotoBackdrop src={backdropFor(variant, selected)} />
      {variant === "home" ? <HomeScene /> : null}
      {variant === "classes" ? <ClassesScene selected={selected} onSelect={onSelect} /> : null}
      {variant === "styles" ? (
        <PhotoDeck
          images={["/media/hero-shala.webp", "/media/stay.webp", "/media/jenny.webp", "/media/garden.webp"]}
          selected={selected}
          onSelect={onSelect}
        />
      ) : null}
      {variant === "teachers" ? <TeachersScene selected={selected} /> : null}
      {variant === "stay" ? (
        <PhotoDeck
          images={["/media/bungalow.webp", "/media/pool.webp", "/media/shala.webp"]}
          selected={selected}
          onSelect={onSelect}
          width={4.7}
          spread={2.15}
        />
      ) : null}
      {variant === "reviews" ? (
        <PhotoDeck
          images={["/media/stay.webp", "/media/hero-shala.webp", "/media/garden.webp", "/media/jenny.webp", "/media/class-space.webp"]}
          selected={selected}
          width={4.35}
          spread={1.25}
        />
      ) : null}
      {variant === "faq" ? (
        <PhotoDeck
          images={["/media/class-space.webp", "/media/garden.webp", "/media/hero-shala.webp", "/media/jenny.webp", "/media/chandra.webp", "/media/bungalow.webp", "/media/pool.webp"]}
          selected={selected}
          onSelect={onSelect}
          width={4.25}
          spread={1.2}
        />
      ) : null}
      {variant === "contact" ? <ContactScene /> : null}
    </group>
  );
}

export function BreathingWorld({ variant, selected, active, onSelect }: WorldProps) {
  const backgrounds: Record<SceneVariant, string> = {
    home: "#d7bda0",
    classes: "#d9c9ae",
    styles: selected === 2 ? "#766860" : "#c8b394",
    teachers: "#342724",
    stay: "#c9b58f",
    reviews: "#493332",
    faq: "#3d3734",
    contact: "#2c3030",
  };

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.15, 9], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      aria-hidden="true"
      tabIndex={-1}
    >
      <color attach="background" args={[backgrounds[variant]]} />
      <ambientLight intensity={1.25} />
      <directionalLight position={[3, 6, 7]} intensity={1.4} color="#ffe7c7" castShadow />
      <Suspense fallback={null}>
        <World variant={variant} selected={selected} onSelect={onSelect} />
        <ContactShadows position={[0, -3.05, 0]} opacity={0.24} scale={13} blur={2.5} far={6} />
      </Suspense>
    </Canvas>
  );
}
