import { useEffect, useRef } from "react";
import { gsap } from "../utils/gsapSetUp";

export const useFadeUp = () => {
    const elementsRef = useRef([]);
    elementsRef.current = [];

    const addToRefs = (el) => {
        if (el && !elementsRef.current.includes(el)) {
            elementsRef.current.push(el);
        }
    };

    useEffect(() => {
        if (elementsRef.current.length === 0) return;

        // Usamos una pequeña optimización: animar cada elemento por separado
        // para que cada uno respete su propia entrada a la pantalla
        elementsRef.current.forEach((el) => {
            gsap.fromTo(el, 
                {
                    y: 50,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%", // Empieza cuando el tope del elemento toca el 90% de la pantalla
                        end: "bottom 10%", // (Opcional) Define un final
                        
                        /* toggleActions define qué pasa en 4 momentos:
                          onEnter, onLeave, onEnterBack, onLeaveBack
                          'play' = reproducir, 'reverse' = revertir
                        */
                        toggleActions: "play reverse play reverse" 
                    }
                }
            );
        });
    }, []);

    return addToRefs;
};