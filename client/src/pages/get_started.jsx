import { memo, useEffect } from "react";

import Navbar from "../components/common/navbar";
import Footer from "../components/common/footer";
import StepCard from "../components/get_started/step_card";

import {
    MdRocketLaunch,
    MdAutoAwesome,
    MdOutlineCalendarMonth,
} from "react-icons/md";

import { BiTimeFive } from "react-icons/bi";

import { DocTitle } from "../utils";

// ========================================
// GET STARTED STEPS
// ========================================

const steps = [
    {
        stepNumber: "01",
        title: "Create an Account",
        description:
            "Sign up with your email to create a new account. If you already have an account, simply log in.",
        linkText: "Sign Up",
        linkTo: "/signup",
    },
    {
        stepNumber: "02",
        title: "Create Your First Timetable",
        description:
            "Start creating your timetable by adding subjects, instructors, classrooms and time slots.",
        linkText: "Create Timetable",
        linkTo: "/dashboard/createTimetable",
    },
    {
        stepNumber: "03",
        title: "Explore Advanced Features",
        description:
            "Explore advanced features like analytics, collaborative tools and smarter academic scheduling.",
        linkText: "Explore Features",
        linkTo: "/features",
    },
];

// ========================================
// MAIN COMPONENT
// ========================================

const GetStarted = () => {

    // Document title
    useEffect(() => {
        document.title = `${DocTitle}Get Started`;
    }, []);

    return (
        <div className="
            flex min-h-screen flex-col
            overflow-hidden
            bg-gray-50 text-gray-900
            transition-colors duration-300
            dark:bg-[#010409] dark:text-gray-100
        ">

            {/* Navbar */}
            <Navbar />

            {/* Main Content */}
            <main className="relative flex-1">

                {/* ========================================
                    BACKGROUND DECORATIONS
                ======================================== */}

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -left-40 top-20
                        h-80 w-80 rounded-full
                        bg-cyan-500/[0.07] blur-3xl
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -right-40 top-96
                        h-80 w-80 rounded-full
                        bg-blue-500/[0.06] blur-3xl
                    "
                />

                {/* ========================================
                    HERO SECTION
                ======================================== */}

                <section className="
                    relative px-4
                    pb-12 pt-16
                    sm:px-6 sm:pt-20
                    lg:px-8 lg:pt-24
                ">
                    <div className="
                        relative z-10 mx-auto
                        max-w-4xl text-center
                        animate-fade-up
                    ">

                        {/* Badge */}
                        <div className="
                            mx-auto inline-flex
                            items-center gap-2
                            rounded-full
                            border border-cyan-500/20
                            bg-cyan-500/[0.08]
                            px-4 py-2
                            text-xs font-semibold
                            uppercase tracking-[0.18em]
                            text-cyan-600
                            dark:text-cyan-400
                        ">
                            <MdRocketLaunch className="text-base" />
                            Getting Started
                        </div>

                        {/* Heading */}
                        <h1 className="
                            mt-7 text-3xl
                            font-extrabold tracking-tight
                            text-gray-900
                            sm:text-4xl
                            md:text-5xl
                            lg:text-6xl
                            dark:text-white
                        ">
                            Start Building
                            <span className="
                                block mt-2
                                text-transparent
                                bg-clip-text
                                bg-gradient-to-r
                                from-cyan-500
                                via-blue-500
                                to-indigo-500
                            ">
                                Smarter Timetables
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="
                            mx-auto mt-6
                            max-w-2xl
                            text-sm leading-7
                            text-gray-600
                            sm:text-base
                            dark:text-gray-400
                        ">
                            Getting started with Timetable Generator
                            is simple. Follow these three steps to
                            organize your academic schedule and make
                            timetable management easier.
                        </p>

                        {/* Decorative line */}
                        <div className="
                            mx-auto mt-8
                            h-1 w-20 rounded-full
                            bg-gradient-to-r
                            from-cyan-400 to-blue-500
                        " />
                    </div>
                </section>

                {/* ========================================
                    STEPS SECTION
                ======================================== */}

                <section className="
                    relative z-10
                    mx-auto max-w-7xl
                    px-4 pb-20
                    sm:px-6
                    lg:px-8 lg:pb-24
                ">

                    {/* Section Heading */}
                    <div className="
                        mb-10 text-center
                        sm:mb-14
                    ">
                        <span className="
                            text-xs font-semibold
                            uppercase tracking-[0.2em]
                            text-cyan-600
                            dark:text-cyan-400
                        ">
                            Three Simple Steps
                        </span>

                        <h2 className="
                            mt-3 text-2xl font-bold
                            text-gray-900
                            sm:text-3xl
                            dark:text-white
                        ">
                            Your Journey Starts Here
                        </h2>
                    </div>

                    {/* Steps Grid */}
                    <div className="
                        grid grid-cols-1
                        gap-6
                        sm:grid-cols-2
                        lg:grid-cols-3
                        lg:gap-8
                    ">
                        {steps.map((step, index) => (
                            <div
                                key={step.stepNumber}
                                className="step-card-animation"
                                style={{
                                    animationDelay: `${index * 120}ms`,
                                }}
                            >
                                <StepCard
                                    stepNumber={step.stepNumber}
                                    title={step.title}
                                    description={step.description}
                                    linkText={step.linkText}
                                    linkTo={step.linkTo}
                                />
                            </div>
                        ))}
                    </div>
                </section>

                {/* ========================================
                    BOTTOM HIGHLIGHT
                ======================================== */}

                <section className="
                    relative z-10
                    mx-auto max-w-5xl
                    px-4 pb-16
                    sm:px-6
                    lg:px-8
                ">
                    <div className="
                        relative overflow-hidden
                        rounded-2xl
                        border border-cyan-500/20
                        bg-gradient-to-r
                        from-cyan-500/[0.08]
                        via-blue-500/[0.06]
                        to-indigo-500/[0.08]
                        p-7 text-center
                        sm:p-10
                    ">

                        <MdAutoAwesome
                            className="
                                mx-auto mb-4
                                text-3xl text-cyan-500
                                dark:text-cyan-400
                            "
                        />

                        <h3 className="
                            text-xl font-bold
                            text-gray-900
                            sm:text-2xl
                            dark:text-white
                        ">
                            Ready to simplify your scheduling?
                        </h3>

                        <p className="
                            mx-auto mt-3 max-w-xl
                            text-sm leading-6
                            text-gray-600
                            dark:text-gray-400
                        ">
                            Take the first step towards better
                            academic planning and a more organized
                            scheduling experience.
                        </p>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <Footer />

            {/* ========================================
                LIGHTWEIGHT ANIMATIONS
            ======================================== */}

            <style>{`
                @keyframes fadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes cardReveal {
                    from {
                        opacity: 0;
                        transform: translateY(24px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-up {
                    animation: fadeUp 650ms ease-out both;
                }

                .step-card-animation {
                    animation: cardReveal 550ms ease-out both;
                }

                @media (prefers-reduced-motion: reduce) {
                    .animate-fade-up,
                    .step-card-animation {
                        animation: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default memo(GetStarted);