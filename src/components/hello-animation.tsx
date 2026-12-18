"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, useSyncExternalStore } from "react";

const HelloPlayer = dynamic(
  () => import("./hello-player").then((m) => m.HelloPlayer),
  {
    ssr: false,
  },
);

const reducedMotion = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(reducedMotion);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** Decorative. Shows a static emoji until the animation is ready, and instead of it when motion is reduced or loading fails. */
export const HelloAnimation = ({ src }: { src: string }) => {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const isReduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotion).matches,
    () => true,
  );
  const onReady = useCallback(() => setStatus("ready"), []);
  const onError = useCallback(() => setStatus("failed"), []);

  const canAnimate = !isReduced && status !== "failed";

  return (
    <div
      aria-hidden="true"
      className="relative flex size-12 shrink-0 items-center justify-center text-3xl"
    >
      {canAnimate && (
        <HelloPlayer src={src} onReady={onReady} onError={onError} />
      )}
      {!(canAnimate && status === "ready") && "👋"}
    </div>
  );
};
