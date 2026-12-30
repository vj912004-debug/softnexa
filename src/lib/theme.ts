export type ThemeChoice = "system" | "light" | "dark";

const KEY = "softnxa-theme";
const EVENT = "softnxa-theme-change";
const DARK = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before first paint, so the page never flashes the wrong theme.
 * It also decides whether the intro plays: home page only, once per session,
 * and never with reduced motion. Any input ends it, even before React has loaded.
 */
export const headScript = `(function(){var d=document.documentElement,c=null,s=0;try{c=localStorage.getItem("${KEY}")}catch(e){}
d.dataset.theme=c==="light"||(c==="system"&&!matchMedia("${DARK}").matches)?"light":"dark";d.dataset.js="";
try{s=sessionStorage.getItem("softnxa-intro");sessionStorage.setItem("softnxa-intro","1")}catch(e){s=1}
if(!s&&location.pathname==="/"&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="play";var n=["pointerdown","keydown","wheel","touchmove","scroll"];
var end=function(v){if(d.dataset.intro==="play")d.dataset.intro=v;n.forEach(function(e){removeEventListener(e,skip)});removeEventListener("animationend",done)},skip=function(){end("skip")},done=function(e){if(e.animationName==="die")end("done")};
n.forEach(function(e){addEventListener(e,skip,{passive:true})});addEventListener("animationend",done)}})()`;

/** Dark unless the visitor chose something else. */
export function readTheme(): ThemeChoice {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "light" || saved === "system" ? saved : "dark";
  } catch {
    return "dark";
  }
}

function paint() {
  const choice = readTheme();
  const light = choice === "light" || (choice === "system" && !window.matchMedia(DARK).matches);
  document.documentElement.dataset.theme = light ? "light" : "dark";
}

export function applyTheme(choice: ThemeChoice) {
  try {
    if (choice === "dark") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked: the choice cannot be kept, so stay with dark.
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
