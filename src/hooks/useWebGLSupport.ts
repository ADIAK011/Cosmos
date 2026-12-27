"use client";

import { useSyncExternalStore } from "react";

let cachedSupport: boolean | null = null;

function subscribe() {
  return () => {};
}

function getSnapshot(): boolean {
  if (cachedSupport !== null) return cachedSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedSupport = Boolean(gl);
    if (gl && "getExtension" in gl) {
      const loseExt = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
      loseExt?.loseContext();
    }
  } catch {
    cachedSupport = false;
  }
  return cachedSupport;
}

function getServerSnapshot(): null {
  return null;
}

export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
