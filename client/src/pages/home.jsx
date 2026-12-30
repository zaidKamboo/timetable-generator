// import { useEffect, useState, useCallback, useRef, useMemo, memo } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import gsap from 'gsap';
// import ScrollTrigger from 'gsap/ScrollTrigger';

// import AboutUs from "../components/home/about_us";
// import Features from "../components/home/features";
// import Testimonials from "../components/home/testimonials";
// import NewsletterSignup from "../components/home/newsletter_signup";
// import Footer from "../components/common/footer";
// import Hero from "../components/home/hero";
// import MainCanvas from "../components/home/main_canvas";

// import { resetDarkMode } from "../store/slices/dark_mode_slice";
// import { showToploadingBar, hideToploadingBar } from '../store/slices/top_loading_bar_slice';
// import { showSpinner, hideSpinner } from '../store/slices/spinner_slice';
// import { makeSelectUser } from '../store/selectors';
// // import HeroCanvas from '../components/home/hero_canvas';

// gsap.registerPlugin(ScrollTrigger);

// const Home = () => {
//     const user = useSelector(makeSelectUser);
//     const dispatch = useDispatch();
//     const [showHero, setShowHero] = useState(false);

//     const frames = { currentIndex: 1, maxIndex: 601 };
//     const canvasRef = useRef(null);
//     const parentRef = useRef(null);
//     const [context, setContext] = useState(null);
//     const imgsLoadedRef = useRef(0);
//     const images = useRef([]);

//     useEffect(() => {
//         document.title = "Timetable Generator";
//         if (!user?._id) dispatch(resetDarkMode());
//     }, [user, dispatch]);

//     useEffect(() => {
//         const canvas = canvasRef.current;
//         if (canvas) {
//             const ctx = canvas.getContext("2d");
//             setContext(ctx);
//         }
//     }, []);

//     const loadImage = useCallback((index) => {
//         if (index >= 1 && index <= frames.maxIndex && context) {
//             const img = images.current[index];
//             if (img && img.complete && img.naturalWidth !== 0) {
//                 const canvas = canvasRef.current;
//                 if (canvas) {
//                     canvas.width = window.innerWidth;
//                     canvas.height = window.innerHeight;

//                     const scaleX = canvas.width / img.width;
//                     const scaleY = canvas.height / img.height;
//                     const scale = Math.max(scaleX, scaleY);

//                     const newWidth = img.width * scale;
//                     const newHeight = img.height * scale;

//                     const offsetX = (canvas.width - newWidth) / 2;
//                     const offsetY = (canvas.height - newHeight) / 2;

//                     context.clearRect(0, 0, canvas.width, canvas.height);
//                     context.imageSmoothingQuality = 'high';
//                     context.imageSmoothingEnabled = true;
//                     context.drawImage(img, offsetX, offsetY, newWidth, newHeight);

//                     frames.currentIndex = index;
//                 }
//             }
//         }
//     }, [frames.maxIndex, context]);

//     const handleResize = useCallback(() => {
//         if (canvasRef.current) {
//             canvasRef.current.width = window.innerWidth;
//             canvasRef.current.height = window.innerHeight;
//             if (frames.currentIndex) {
//                 loadImage(frames.currentIndex);
//             }
//         }
//     }, [frames.currentIndex, loadImage]);

//     useEffect(() => {
//         window.addEventListener('resize', handleResize);
//         handleResize();
//         return () => window.removeEventListener('resize', handleResize);
//     }, [handleResize]);

//     const startAnimation = useCallback(() => {
//         if (parentRef.current) {
//             gsap.timeline({
//                 scrollTrigger: {
//                     trigger: parentRef.current,
//                     start: "top top",
//                     end: "bottom top",
//                     scrub: true,
//                     onUpdate: (self) => {
//                         const frameIndex = Math.floor(self.progress * (frames.maxIndex - 1) + 1);
//                         if (frameIndex !== frames.currentIndex) {
//                             loadImage(frameIndex);
//                         }
//                     }
//                 }
//             });
//         }
//     }, [frames.maxIndex, frames.currentIndex, loadImage]);

//     const preloadImages = useCallback(() => {
//         const maxIndex = frames.maxIndex;

//         const loadImageAtIndex = (index) => {
//             if (index > maxIndex) {
//                 startAnimation();
//                 return;
//             }

//             const imageUrl = `/frames/frame_${index.toString().padStart(4, "0")}.jpg`;
//             const img = new Image();
//             img.src = imageUrl;

//             img.onload = () => {
//                 if (img.naturalWidth !== 0) {
//                     imgsLoadedRef.current += 1;

//                     if (imgsLoadedRef.current === maxIndex) {
//                         console.log("All frames loaded");
//                         setShowHero(true);
//                         dispatch(hideSpinner());
//                         dispatch(hideToploadingBar());
//                     }

//                     loadImageAtIndex(index + 1);
//                 }
//             };

//             img.onerror = () => {
//                 loadImageAtIndex(index + 1);
//             };

//             images.current[index] = img;
//         };

//         loadImageAtIndex(1);
//     }, [frames.maxIndex, startAnimation, dispatch]);

//     useEffect(() => {
//         dispatch(showToploadingBar());
//         dispatch(showSpinner());
//         preloadImages();
//     }, [preloadImages, dispatch]);

//     const memoizedHero = useMemo(() => showHero && <Hero />, [showHero]);
//     const memoizedHero2 = useMemo(() => showHero && <MainCanvas />, [showHero])
//     return (
//         <div className="font-sans antialiased text-gray-900 bg-white dark:bg-gray-900 heroContainer w-full overflow-hidden relative">
//             {/* <div className="absolute w-screen z-30 h-screen">
//                 {memoizedHero}
//             </div> */}
//             <div className="relative z-20">
//                 {memoizedHero2}
//             </div>

//             <div className="fixed inset-0 z-10 top-0 left-0 w-full h-screen">
//                 <canvas ref={canvasRef} className="w-full h-full object-cover"></canvas>
//             </div>
//             <div
//                 ref={parentRef}
//                 className="relative z-10 mt-[120vh] min-h-screen"
//             >
//                 <AboutUs />
//                 <Features />
//                 {/* <div className="sticky bottom-0 flex flex-col justify-center">
//                     <div className="flex-grow w-full">
//                         <Testimonials parentRef={parentRef} />
//                     </div>
//                 </div> */}

//                 <NewsletterSignup parentRef={parentRef} />

//                 <Footer />
//             </div>
//         </div>
//     );
// };

// export default memo(Home);
import {
    useEffect,
    useState,
    useCallback,
    useRef,
    memo,
} from "react";

import { useDispatch, useSelector } from "react-redux";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import AboutUs from "../components/home/about_us";
import Features from "../components/home/features";

import Testimonials from "../components/home/testimonials";
import NewsletterSignup from "../components/home/newsletter_signup";
import Footer from "../components/common/footer";
import MainCanvas from "../components/home/main_canvas";

import { resetDarkMode } from "../store/slices/dark_mode_slice";

import {
    showToploadingBar,
    hideToploadingBar,
} from "../store/slices/top_loading_bar_slice";

import {
    showSpinner,
    hideSpinner,
} from "../store/slices/spinner_slice";

import { makeSelectUser } from "../store/selectors";

gsap.registerPlugin(ScrollTrigger);


// Configuration
const MAX_FRAMES = 601;
const INITIAL_FRAMES = 20;
const MAX_CONCURRENT_LOADS = 6;

const getFramePath = (index) => {
    return `/frames/frame_${String(index).padStart(4, "0")}.jpg`;
};


const Home = () => {
    const user = useSelector(makeSelectUser);
    const dispatch = useDispatch();

    const [showHero, setShowHero] = useState(false);

    const canvasRef = useRef(null);
    const parentRef = useRef(null);

    const imagesRef = useRef([]);
    const currentFrameRef = useRef(1);

    // --------------------------------
    // User and page initialization
    // --------------------------------

    useEffect(() => {
        document.title = "Timetable Generator";

        if (!user?._id) {
            dispatch(resetDarkMode());
        }
    }, [user, dispatch]);


    // --------------------------------
    // Canvas rendering
    // --------------------------------

    const drawFrame = useCallback((index) => {
        const canvas = canvasRef.current;

        const img = imagesRef.current[index];

        if (!canvas || !img || !img.complete || !img.naturalWidth) {
            return;
        }

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        const width = window.innerWidth;
        const height = window.innerHeight;

        const scale = Math.max(
            width / img.width,
            height / img.height
        );

        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;

        const offsetX = (width - drawWidth) / 2;
        const offsetY = (height - drawHeight) / 2;

        ctx.clearRect(0, 0, width, height);

        ctx.drawImage(
            img,
            offsetX,
            offsetY,
            drawWidth,
            drawHeight
        );

        currentFrameRef.current = index;
    }, []);


    // --------------------------------
    // Canvas resize
    // --------------------------------

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const resizeCanvas = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            // Limit DPR to reduce GPU/memory usage
            const dpr = Math.min(
                window.devicePixelRatio || 1,
                1.5
            );

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            const ctx = canvas.getContext("2d");

            if (!ctx) return;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            drawFrame(currentFrameRef.current);
        };

        resizeCanvas();

        window.addEventListener("resize", resizeCanvas);

        return () => {
            window.removeEventListener("resize", resizeCanvas);
        };
    }, [drawFrame]);


    // --------------------------------
    // Image loading utility
    // --------------------------------

    const loadFrame = useCallback((index) => {
        return new Promise((resolve) => {

            // Reuse already loaded image
            if (imagesRef.current[index]) {
                const existingImage = imagesRef.current[index];

                if (existingImage.complete) {
                    resolve(
                        existingImage.naturalWidth > 0
                            ? existingImage
                            : null
                    );

                    return;
                }
            }

            const img = new Image();

            img.decoding = "async";

            img.onload = () => {
                resolve(img);
            };

            img.onerror = () => {
                console.warn(`Failed to load frame: ${index}`);

                resolve(null);
            };

            imagesRef.current[index] = img;

            img.src = getFramePath(index);
        });
    }, []);


    // --------------------------------
    // Controlled parallel preloading
    // --------------------------------

    const preloadRange = useCallback(
        async (start, end, concurrency, isCancelled) => {

            let nextIndex = start;

            const worker = async () => {

                while (nextIndex <= end && !isCancelled()) {

                    const index = nextIndex++;

                    await loadFrame(index);
                }
            };

            const workers = Array.from(
                {
                    length: Math.min(
                        concurrency,
                        end - start + 1
                    ),
                },
                () => worker()
            );

            await Promise.all(workers);
        },
        [loadFrame]
    );


    // --------------------------------
    // Initial and background loading
    // --------------------------------

    useEffect(() => {
        let cancelled = false;

        const isCancelled = () => cancelled;

        const initialize = async () => {

            dispatch(showToploadingBar());
            dispatch(showSpinner());

            try {

                // Step 1: Load initial 20 frames
                console.log("Loading initial frames...");

                await preloadRange(
                    1,
                    INITIAL_FRAMES,
                    MAX_CONCURRENT_LOADS,
                    isCancelled
                );

                if (cancelled) return;

                // Step 2: Show landing page
                console.log("Initial frames ready");

                setShowHero(true);

                drawFrame(1);

                dispatch(hideSpinner());
                dispatch(hideToploadingBar());

                // Step 3: Load remaining frames in background
                console.log("Loading remaining frames...");

                await preloadRange(
                    INITIAL_FRAMES + 1,
                    MAX_FRAMES,
                    MAX_CONCURRENT_LOADS,
                    isCancelled
                );

                if (!cancelled) {
                    console.log("All frames loaded");
                }

            } catch (error) {

                console.error(
                    "Frame preloading error:",
                    error
                );

                if (!cancelled) {
                    setShowHero(true);

                    dispatch(hideSpinner());
                    dispatch(hideToploadingBar());
                }
            }
        };

        initialize();

        return () => {
            cancelled = true;
        };

    }, [dispatch, preloadRange, drawFrame]);


    // --------------------------------
    // GSAP ScrollTrigger animation
    // --------------------------------

    useEffect(() => {

        if (!showHero) return;

        const parent = parentRef.current;

        if (!parent) return;

        const scrollTrigger = ScrollTrigger.create({

            trigger: parent,

            start: "top top",

            end: "bottom top",

            scrub: true,

            onUpdate: (self) => {

                const frameIndex = Math.min(
                    MAX_FRAMES,
                    Math.max(
                        1,
                        Math.floor(
                            self.progress * (MAX_FRAMES - 1) + 1
                        )
                    )
                );

                if (
                    frameIndex !== currentFrameRef.current
                ) {

                    drawFrame(frameIndex);
                }
            },
        });

        ScrollTrigger.refresh();

        return () => {
            scrollTrigger.kill();
        };

    }, [showHero, drawFrame]);


    // --------------------------------
    // Render
    // --------------------------------

    return (
        <div className="
            font-sans
            antialiased
            text-gray-900
            bg-white
            dark:bg-gray-900
            heroContainer
            w-full
            overflow-hidden
            relative
        ">

            {/* Main Hero */}
            <div className="relative z-20">

                {showHero && <MainCanvas />}

            </div>


            {/* Animation Canvas */}
            <div className="
                fixed
                inset-0
                z-10
                top-0
                left-0
                w-full
                h-screen
                pointer-events-none
            ">

                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                />

            </div>


            {/* Main Content */}
            <div
                ref={parentRef}
                className="
                    relative
                    z-10
                    mt-[120vh]
                    min-h-screen
                "
            >

                <AboutUs />

                <Features />

                <div className="sticky bottom-0 flex flex-col justify-center">
                    <div className="flex-grow w-full">
                        <Testimonials parentRef={parentRef} />
                    </div>
                </div>
                <NewsletterSignup
                    parentRef={parentRef}
                />

                <Footer />

            </div>

        </div>
    );
};

export default memo(Home);