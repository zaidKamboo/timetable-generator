import { forwardRef, memo, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CatchyText = forwardRef(
    ({ text, className = '', isAtTopOfCylinder }, ref) => {
        useEffect(() => {
            const element = ref?.current;

            if (!isAtTopOfCylinder || !element) return;

            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;

            if (prefersReducedMotion) {
                gsap.set(element, {
                    autoAlpha: 1,
                    y: 0,
                });

                return;
            }

            const ctx = gsap.context(() => {
                gsap.fromTo(
                    element,
                    {
                        autoAlpha: 0,
                        y: 40,
                    },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: element,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                            once: true,
                        },
                    }
                );
            }, element);

            return () => ctx.revert();
        }, [isAtTopOfCylinder, ref]);

        if (!isAtTopOfCylinder) return null;

        return (
            <h1
                ref={ref}
                className={`
                    w-full
                    text-center
                    text-2xl
                    font-semibold
                    md:text-4xl
                    lg:text-6xl
                    great-vibes-regular
                    text-gray-950
                    dark:text-white
                    [text-shadow:0_0_5px_aqua,0_0_10px_cyan]
                    dark:[text-shadow:0_0_5px_#22d3ee,0_0_12px_#06b6d4]
                    ${className}
                `}
            >
                {text}
            </h1>
        );
    }
);

CatchyText.displayName = 'CatchyText';

export default memo(CatchyText);