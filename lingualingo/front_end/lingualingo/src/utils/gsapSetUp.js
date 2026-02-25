import { gsap } from "gsap/gsap-core";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { TextPlugin } from "gsap/TextPlugin";

//Registrar plugins globalmente  
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

// Exportamos gsap con los plugins ya integrados
export * from "gsap";
export { ScrollTrigger, ScrollToPlugin, TextPlugin };