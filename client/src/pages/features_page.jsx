
import { memo, useEffect, useRef } from "react";
import Footer from "../components/common/footer";
import Navbar from "../components/common/navbar";

import {
    BiTime,
    BiBell,
    BiBarChartAlt,
    BiUser,
    BiLock,
    BiCog,
    BiGroup,
    BiMobile,
} from "react-icons/bi";
import { MdAutoAwesome } from "react-icons/md";

import { DocTitle } from "../utils";
import Card from "../components/features/card";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ========================================
// FEATURE DATA
// ========================================

const featureData = [
    {
        icon: BiTime,
        title: "Easy Scheduling",
        description:
            "Quickly schedule lectures and manage timetables with our easy-to-use interface.",
    },
    {
        icon: BiBell,
        title: "Real-Time Updates",
        description:
            "Get real-time updates and notifications for any changes in the timetable.",
    },
    {
        icon: BiBarChartAlt,
        title: "Analytics",
        description:
            "Analyze attendance, lecture effectiveness, and other metrics with our built-in analytics tools.",
    },
    {
        icon: BiUser,
        title: "User-Friendly Interface",
        description:
            "Enjoy a seamless and intuitive user experience with our user-friendly interface.",
    },
    {
        icon: BiLock,
        title: "Secure Access",
        description:
            "Protect your data with our secure access and authentication features.",
    },
    {
        icon: BiCog,
        title: "Customizable Settings",
        description:
            "Tailor your timetable management experience with our customizable settings.",
    },
    {
        icon: BiGroup,
        title: "Collaborative Tools",
        description:
            "Work together with your team using our collaborative scheduling tools.",
    },
    {
        icon: BiMobile,
        title: "Mobile-Friendly",
        description:
            "Access and manage your timetables on the go with our mobile-friendly design.",
    },
];

// ========================================
// FEATURES PAGE
// ========================================

const FeaturesPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        document.title = DocTitle + "Features";

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".features-heading",
                {
                    opacity: 0,
                    y: 25,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power3.out",
                }
            );

            gsap.fromTo(
                ".features-subtitle",
                {
                    opacity: 0,
                    y: 15,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    delay: 0.15,
                    ease: "power3.out",
                }
            );

            gsap.fromTo(
                ".feature-card",
                {
                    opacity: 0,
                    y: 35,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ".features-grid",
                        start: "top 85%",
                        once: true,
                    },
                }
            );
        }, pageRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={pageRef}
            className="
                min-h-screen overflow-hidden
                bg-white text-gray-900
                transition-colors duration-300
                dark:bg-gray-900 dark:text-gray-100
            "
        >
            <Navbar />

            <main className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

                {/* BACKGROUND DECORATIONS */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute -right-40 top-0
                        h-72 w-72 rounded-full
                        bg-cyan-400/10 blur-3xl
                        dark:bg-cyan-500/10
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute -left-40 top-1/2
                        h-72 w-72 rounded-full
                        bg-blue-400/10 blur-3xl
                        dark:bg-blue-500/10
                    "
                />

                {/* PAGE HEADER */}
                <section className="relative mb-14 text-center sm:mb-16">

                    <div className="
                        features-heading
                        mb-5 inline-flex items-center gap-2
                        rounded-full border
                        border-cyan-200 bg-cyan-50
                        px-4 py-2
                        text-xs font-semibold uppercase tracking-[0.18em]
                        text-cyan-700
                        dark:border-cyan-400/20
                        dark:bg-cyan-400/10
                        dark:text-cyan-300
                    ">
                        <MdAutoAwesome className="text-base" />
                        What makes us different
                    </div>

                    <h1 className="
                        features-heading
                        text-3xl font-extrabold tracking-tight
                        text-cyan-950
                        sm:text-4xl lg:text-5xl
                        dark:text-white
                    ">
                        Our Features
                        <span className="block mt-2 text-cyan-500">
                            Simplifying Your Scheduling
                        </span>
                    </h1>

                    <p className="
                        features-subtitle
                        mx-auto mt-6 max-w-2xl
                        text-sm leading-7
                        text-gray-600
                        sm:text-base
                        dark:text-gray-400
                    ">
                        Everything you need to create, organize, and manage
                        your academic timetables efficiently — all in one place.
                    </p>

                </section>

                {/* FEATURES GRID */}
                <section
                    aria-label="Platform features"
                    className="
                        features-grid relative
                        grid grid-cols-1 gap-5
                        sm:grid-cols-2
                        lg:grid-cols-3
                        lg:gap-7
                    "
                >
                    {featureData.map((feature, index) => (
                        <Card
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                            index={index}
                        />
                    ))}
                </section>

                {/* BOTTOM CTA */}
                <section className="
                    relative mt-16 overflow-hidden
                    rounded-3xl border
                    border-cyan-200 bg-gradient-to-br
                    from-cyan-50 via-white to-blue-50
                    px-6 py-10 text-center
                    sm:px-10 sm:py-12
                    dark:border-cyan-400/20
                    dark:from-cyan-950/60
                    dark:via-gray-800
                    dark:to-blue-950/40
                ">
                    <div className="
                        mx-auto flex h-12 w-12
                        items-center justify-center
                        rounded-2xl bg-cyan-500/10
                        text-cyan-600
                        dark:text-cyan-300
                    ">
                        <MdAutoAwesome className="text-2xl" />
                    </div>

                    <h2 className="
                        mt-5 text-xl font-bold
                        text-cyan-950
                        sm:text-2xl
                        dark:text-white
                    ">
                        Ready to simplify your scheduling?
                    </h2>

                    <p className="
                        mx-auto mt-3 max-w-xl
                        text-sm leading-6
                        text-gray-600
                        dark:text-gray-400
                    ">
                        Explore the platform and discover a smarter way
                        to organize your academic timetable.
                    </p>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default memo(FeaturesPage);
