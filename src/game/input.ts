export const input = {
  injected: null as string[] | null,
  keys: new Set<string>(),
  stickX: 0,
  stickY: 0,
};

export let probeYaw = 0;
export let probeSpeed = 0;

export function setProbe(yaw: number, speed: number) {
  probeYaw = yaw;
  probeSpeed = speed;
}

export function setStick(x: number, y: number) {
  input.stickX = x;
  input.stickY = y;
}

function alias(code: string) {
  if (code === "ArrowUp") return "KeyW";
  if (code === "ArrowDown") return "KeyS";
  if (code === "ArrowLeft") return "KeyA";
  if (code === "ArrowRight") return "KeyD";
  return code;
}

export function isDown(code: string) {
  if (input.injected) return input.injected.includes(code);
  return input.keys.has(code);
}

export function moveAxes() {
  if (input.injected) {
    let x = 0;
    let y = 0;
    if (input.injected.includes("KeyW")) y += 1;
    if (input.injected.includes("KeyS")) y -= 1;
    if (input.injected.includes("KeyD")) x += 1;
    if (input.injected.includes("KeyA")) x -= 1;
    return { x, y };
  }
  let x = input.stickX;
  let y = input.stickY;
  if (input.keys.has("KeyW")) y += 1;
  if (input.keys.has("KeyS")) y -= 1;
  if (input.keys.has("KeyD")) x += 1;
  if (input.keys.has("KeyA")) x -= 1;
  return { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
}

function typingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
}

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}

if (typeof window !== "undefined") {
  window.__controlsTest = {
    getYaw: () => probeYaw,
    getSpeed: () => probeSpeed,
    setKeys: (codes) => {
      input.injected = codes.length ? codes : null;
      if (!codes.length) input.keys.clear();
    },
  };

  window.addEventListener("keydown", (event) => {
    if (typingTarget(event.target)) return;
    const code = alias(event.code);
    if (["KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "ShiftLeft", "ShiftRight"].includes(code)) {
      event.preventDefault();
    }
    input.keys.add(code);
  });

  window.addEventListener("keyup", (event) => {
    input.keys.delete(alias(event.code));
    input.keys.delete(event.code);
  });

  window.addEventListener("blur", () => input.keys.clear());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) input.keys.clear();
  });
}
