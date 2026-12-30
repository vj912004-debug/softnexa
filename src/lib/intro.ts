/**
 * Runs in <head> before first paint. The branded loading screen plays once per
 * session, on the home page, for about a second. The page is already rendered
 * underneath. Any input ends it, and reduced motion skips it.
 */
export const introScript = `(function(){var d=document.documentElement,s=1;d.dataset.js="";
try{s=sessionStorage.getItem("softnxa-intro");sessionStorage.setItem("softnxa-intro","1")}catch(e){}
if(s||location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.dataset.intro="play";var n=["pointerdown","keydown","wheel","touchmove"];
function end(){delete d.dataset.intro;n.forEach(function(e){removeEventListener(e,end)});removeEventListener("animationend",done)}
function done(e){if(e.animationName==="intro-out")end()}
n.forEach(function(e){addEventListener(e,end,{passive:true})});addEventListener("animationend",done)})()`;
