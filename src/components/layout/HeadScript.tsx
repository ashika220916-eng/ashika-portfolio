import { PRELOADER_SESSION_KEY, THEME_STORAGE_KEY } from "@/lib/constants";

/**
 * Runs before first paint:
 *  - applies the saved theme (light is the default),
 *  - adds `motion-ok` unless the user prefers reduced motion (CSS hides hero pieces until GSAP is ready),
 *  - adds `preloaded` if the preloader already ran this session,
 *  - safety net: if JS never boots, un-hide everything after 6s.
 */
export function HeadScript() {
  const code = `(function(){var d=document.documentElement;
try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="dark"||t==="light")d.setAttribute("data-theme",t);}catch(e){}
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("motion-ok");
try{if(sessionStorage.getItem(${JSON.stringify(PRELOADER_SESSION_KEY)}))d.classList.add("preloaded");}catch(e){d.classList.add("preloaded");}
setTimeout(function(){if(!d.classList.contains("motion-ready")){d.classList.remove("motion-ok");d.classList.add("preloaded");}},6000);
})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
