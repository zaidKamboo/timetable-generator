import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

import Scene from "./cylinder_scene";
import CatchyText from "./catchy_text";

gsap.registerPlugin(ScrollTrigger);

const MainCanvas = () => {
    const [scrollY, setScrollY] = useState(0);
    const [isAtTopOfCylinder, setIsAtTopOfCylinder] = useState(false);
    const [isAtBottomOfCanvas, setIsAtBottomOfCanvas] = useState(false);
    const textRef = useRef(null);
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    const handleScroll = useCallback(() => {
        const currentScrollY = window.scrollY;

        setScrollY(currentScrollY);

        if (currentScrollY >= 295 * window.innerHeight / 100) {
            setIsAtBottomOfCanvas(true);
        } else {
            setIsAtBottomOfCanvas(false);
        }
    }, []);

    // ...

    useEffect(() => {
        if (isAtBottomOfCanvas) {
            gsap.to(window, {
                scrollTo: 0,
                duration: 1,
                onComplete: () => {
                    
                    setTimeout(() => {
                        setIsAtTopOfCylinder(false);
                    }, 1000); 
                },
            });

            if (containerRef.current) {
                containerRef.current.classList.add("absolute-position");
                containerRef.current.classList.remove("fixed-position");
            }
        } else {
            if (containerRef.current) {
                containerRef.current.classList.add("fixed-position");
                containerRef.current.classList.remove("absolute-position");
            }
        }
    }, [isAtBottomOfCanvas]);


    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    useEffect(() => {
        ScrollTrigger.create({
            trigger: textRef.current,
            start: "top 80%",
            end: "top 20%",
            scrub: true,
            toggleActions: "play none none reverse",
            onEnter: () => gsap.to(textRef.current, { opacity: 1, y: "0vh" }),
            onLeaveBack: () => gsap.to(textRef.current, { opacity: 0, y: "100vh" }),
        });
    }, []);



    const normalizedScroll = useMemo(
        () => scrollY / (window.innerHeight * 3),
        [scrollY]
    );

    return (
        <div ref={canvasRef} className="relative h-[295vh] w-screen bg-zinc-950 overflow-x-hidden">
            <div ref={containerRef} className="cont fixed-position z-10 bg-black h-screen w-[100vw] flex flex-col items-center justify-center overflow-x-hidden">
                <Canvas
                    className="h-full w-full"
                    camera={{ position: [0, 0, 5], fov: 30 }}
                    onCreated={({ gl }) => {
                        gl.setPixelRatio(window.devicePixelRatio);
                        gl.setSize(window.innerWidth, window.innerHeight);
                    }}
                >
                    <ambientLight intensity={0.1} />
                    <Scene scrollProgress={normalizedScroll} onTopOfCylinder={setIsAtTopOfCylinder} />
                    <EffectComposer>
                        <Bloom
                            mipmapBlur
                            intensity={13.0}
                            luminanceThreshold={0}
                            luminanceSmoothing={0}
                        />
                    </EffectComposer>
                </Canvas>

                {isAtTopOfCylinder && (
                    <CatchyText
                        ref={textRef}
                        isAtTopOfCylinder={isAtTopOfCylinder}
                        text="Manage Your most valuable resource Efficiently!"
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    />

                )}
            </div>
        </div>
    );
};

export default MainCanvas;
