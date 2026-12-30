export type ThemeChoice = "system" | "light" | "dark";

const KEY = "softnxa-theme";
const EVENT = "softnxa-theme-change";
const DARK = "(prefers-color-scheme: dark)";

/** Runs in <head> before first paint, so the page never flashes the wrong theme. */
export const themeScript = `(function(){var d=document.documentElement,c=null;try{c=localStorage.getItem("${KEY}")}catch(e){}
d.dataset.theme=c==="light"||c==="dark"?c:matchMedia("${DARK}").matches?"dark":"light";d.dataset.js=""})()`;

export function readTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

function paint() {
  const choice = readTheme();
  const dark = choice === "system" ? window.matchMedia(DARK).matches : choice === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export function applyTheme(choice: ThemeChoice) {
  try {
    if (choice === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked: the choice cannot be kept, so stay with the device.
  }
  paint();
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(notify: () => void) {
  const media = window.matchMedia(DARK);
  const update = () => {
    paint();
    notify();
  };
  media.addEventListener("change", update);
  window.addEventListener("storage", update);
  window.addEventListener(EVENT, notify);
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener("storage", update);
    window.removeEventListener(EVENT, notify);
  };
}
