import { memo, useEffect, useRef } from 'react';
import {
    MdLightbulbOutline,
    MdAccessibility,
    MdSecurity,
    MdPeople,
} from 'react-icons/md';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

import AboutUsImage from '../../assets/images/aboutUs.jpeg';

gsap.registerPlugin(ScrollTrigger);

const values = [
    {
        icon: MdLightbulbOutline,
        title: 'Innovation',
        description:
            'We strive to bring the latest technological advancements to our users, making the timetable creation process as efficient and effective as possible.',
        iconColor: 'text-amber-500 dark:text-amber-400',
        iconBg: 'bg-amber-50/70 dark:bg-amber-400/10',
    },
    {
        icon: MdAccessibility,
        title: 'Simplicity',
        description:
            'Our application is designed to be intuitive and easy to use, ensuring that anyone can create and manage timetables with minimal effort.',
        iconColor: 'text-emerald-600 dark:text-emerald-400',
        iconBg: 'bg-emerald-50/70 dark:bg-emerald-400/10',
    },
    {
        icon: MdSecurity,
        title: 'Reliability',
        description:
            'We understand the importance of dependable tools in an educational setting, and we are dedicated to providing a robust and reliable solution.',
        iconColor: 'text-rose-500 dark:text-rose-400',
        iconBg: 'bg-rose-50/70 dark:bg-rose-400/10',
    },
    {
        icon: MdPeople,
        title: 'Community',
        description:
            'We believe in the power of collaboration and actively seek feedback from our users to continually improve our application.',
        iconColor: 'text-blue-600 dark:text-blue-400',
        iconBg: 'bg-blue-50/70 dark:bg-blue-400/10',
    },
];

const paragraphs = [
    'Welcome to our Timetable Generator Application! Our mission is to simplify the process of creating and managing timetables for educational institutions, ensuring a seamless and efficient experience for administrators, teachers, and students.',

    'Our application leverages modern technology to provide a user-friendly interface that allows for easy customization and adaptability. With features such as automatic conflict detection, customizable time slots, and responsive design, our goal is to help you save time and reduce administrative workload.',

    'We are committed to continuous improvement and innovation, and we value the feedback of our users. If you have any suggestions or need assistance, please do not hesitate to contact us.',
];

const AboutUs = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);
    const imageRef = useRef(null);
    const headingRef = useRef(null);
    const cardsRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (prefersReducedMotion) return;

        const heading = headingRef.current;
        const content = contentRef.current;
        const image = imageRef.current;
        const cards = cardsRef.current;

        const ctx = gsap.context(() => {
            // Heading animation
            gsap.fromTo(
                heading,
                {
                    autoAlpha: 0,
                    y: 25,
                },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: heading,
                        start: 'top 90%',
                        once: true,
                    },
                }
            );

            // Text content animation
            if (content?.children.length) {
                gsap.fromTo(
                    content.children,
                    {
                        autoAlpha: 0,
                        y: 25,
                    },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.7,
                        stagger: 0.15,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: content,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }

            // Image animation
            if (image) {
                gsap.fromTo(
                    image,
                    {
                        autoAlpha: 0,
                        scale: 0.96,
                        y: 20,
                    },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        y: 0,
                        duration: 0.9,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: image,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }

            // Vision and values cards animation
            if (cards?.children.length) {
                gsap.fromTo(
                    cards.children,
                    {
                        autoAlpha: 0,
                        y: 30,
                    },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.65,
                        stagger: 0.12,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: cards,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }
        }, section);

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <section
            id="about-us-section"
            ref={sectionRef}
            className="
                relative isolate overflow-hidden
                bg-transparent
                px-4 py-16
                transition-colors duration-300
                sm:px-6 sm:py-20
                lg:px-8 lg:py-24
            "
        >
            {/* Subtle transparent background decorations */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute -top-32 left-1/4 -z-10
                    h-80 w-80 rounded-full
                    bg-cyan-400/5 blur-3xl
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute bottom-0 right-0 -z-10
                    h-96 w-96 rounded-full
                    bg-blue-400/5 blur-3xl
                "
            />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div
                    ref={headingRef}
                    className="mb-12 text-center sm:mb-16"
                >
                    <span
                        className="
                            mb-4 inline-flex items-center
                            rounded-full
                            border border-cyan-300/50
                            bg-cyan-200 dark:bg-cyan-950
                            px-4 py-1.5
                            text-xs font-bold uppercase tracking-wider
                            text-cyan-800 dark:text-cyan-300
                        "
                    >
                        Who We Are
                    </span>

                    <h2
                        className="
                            text-3xl font-extrabold tracking-tight
                            text-white dark:text-white
                            sm:text-4xl lg:text-5xl
                        "
                    >
                        About{' '}
                        <span
                            className="
                                bg-gradient-to-r
                                from-cyan-600 to-blue-600
                                bg-clip-text text-transparent
                                dark:from-cyan-400 dark:to-blue-400
                            "
                        >
                            Us
                        </span>
                    </h2>

                    <p
                        className="
                            mx-auto mt-4 max-w-2xl
                            text-sm leading-7
                            text-white 
                            sm:text-base
                        "
                    >
                        Making timetable management simpler, smarter and more
                        efficient for educational institutions.
                    </p>
                </div>

                {/* About Content */}
                <div
                    className="
                        grid grid-cols-1 items-center
                        gap-10 lg:grid-cols-2 lg:gap-16
                    "
                >
                    {/* Text */}
                    <div
                        ref={contentRef}
                        className="
                            order-2 space-y-5
                            lg:order-1
                        "
                    >
                        {paragraphs.map((paragraph, index) => (
                            <p
                                key={index}
                                className="
                                    text-sm leading-8
                                    text-white
                                    sm:text-base lg:text-lg
                                "
                            >
                                {paragraph}
                            </p>
                        ))}

                        {/* Feature Tags */}
                        <div className="flex flex-wrap gap-3 pt-3">
                            <span
                                className="
                                    rounded-full
                                    border border-cyan-300/50
                                    bg-cyan-50 dark:bg-cyan-950/20
                                    px-4 py-2
                                    text-xs font-semibold
                                    text-cyan-800 dark:text-cyan-300
                                    sm:text-sm
                                "
                            >
                                Smart Scheduling
                            </span>

                            <span
                                className="
                                    rounded-full
                                    border border-blue-300/50
                                    bg-blue-50 dark:bg-blue-950/20
                                    px-4 py-2
                                    text-xs font-semibold
                                    text-blue-800 dark:text-blue-300
                                    sm:text-sm
                                "
                            >
                                Time Saving
                            </span>

                            <span
                                className="
                                    rounded-full
                                    border border-violet-300/50
                                    bg-violet-50 dark:bg-violet-950/20
                                    px-4 py-2
                                    text-xs font-semibold
                                    text-violet-800 dark:text-violet-300
                                    sm:text-sm
                                "
                            >
                                Easy Management
                            </span>
                        </div>
                    </div>

                    {/* Image */}
                    <div
                        ref={imageRef}
                        className="
                            group relative
                            order-1 lg:order-2
                        "
                    >
                        <div
                            className="
                                absolute -inset-3
                                rounded-3xl
                                bg-gradient-to-br
                                from-cyan-400/15 to-blue-500/15
                                opacity-70 blur-xl
                                transition duration-500
                                group-hover:opacity-100
                            "
                        />

                        <div
                            className="
                                relative overflow-hidden
                                rounded-2xl
                                border border-white/30 dark:border-white/10
                                bg-white/20 dark:bg-gray-900/25
                                p-2
                                shadow-xl
                                backdrop-blur-sm
                            "
                        >
                            <img
                                src={AboutUsImage}
                                alt="Timetable Generator application overview"
                                loading="lazy"
                                decoding="async"
                                className="
                                    aspect-[4/3] w-full
                                    rounded-xl object-cover
                                    transition-transform duration-700
                                    group-hover:scale-[1.03]
                                "
                            />

                            <div
                                className="
                                    absolute bottom-5 left-5 right-5
                                    rounded-xl
                                    border border-white/30 dark:border-gray-700/50
                                    bg-white/75 dark:bg-gray-950/65
                                    p-4
                                    shadow-lg
                                    backdrop-blur-md
                                "
                            >
                                <p
                                    className="
                                        text-sm font-bold
                                        text-black
                                        sm:text-base
                                    "
                                >
                                    Smarter Timetable Management
                                </p>

                                <p
                                    className="
                                        mt-1 text-xs
                                        text-white
                                        sm:text-sm
                                    "
                                >
                                    Simplify planning. Improve productivity.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vision and Values */}
                <div className="mt-20 sm:mt-24">

                    {/* Section Heading */}
                    <div className="mb-10 text-center sm:mb-12">
                        <span
                            className="
                                mb-3 inline-block
                                text-xs font-bold uppercase tracking-widest
                                text-cyan-700 dark:text-cyan-400
                            "
                        >
                            What Drives Us
                        </span>

                        <h3
                            className="
                                text-2xl font-extrabold tracking-tight
                                text-gray-950 dark:text-white
                                sm:text-3xl lg:text-4xl
                            "
                        >
                            Our Vision and Values
                        </h3>

                        <p
                            className="
                                mx-auto mt-3 max-w-xl
                                text-sm leading-7
                                text-white
                                sm:text-base
                            "
                        >
                            The principles that shape our platform and guide
                            everything we build.
                        </p>
                    </div>

                    {/* Value Cards */}
                    <div
                        ref={cardsRef}
                        className="
                            grid grid-cols-1 gap-5
                            sm:grid-cols-2 lg:grid-cols-4
                        "
                    >
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <article
                                    key={value.title}
                                    className="
                                        group rounded-2xl
                                        border border-white/30 dark:border-gray-700/50
                                        bg-white/20 dark:bg-gray-900/25
                                        p-6
                                        shadow-sm
                                        backdrop-blur-sm
                                        transition-all duration-300
                                        hover:-translate-y-1
                                        hover:border-cyan-400/60
                                        hover:bg-white/30 dark:hover:bg-gray-900/40
                                        hover:shadow-xl
                                        hover:shadow-cyan-950/5
                                        sm:p-7
                                    "
                                >
                                    <div
                                        className={`
                                            mb-5 flex h-14 w-14
                                            items-center justify-center
                                            rounded-2xl
                                            ${value.iconBg}
                                            transition-transform duration-300
                                            group-hover:scale-110
                                        `}
                                    >
                                        <Icon
                                            className={`
                                                h-7 w-7
                                                ${value.iconColor}
                                            `}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <h4
                                        className="
                                            mb-3 text-lg font-bold
                                            text-white
                                        "
                                    >
                                        {value.title}
                                    </h4>

                                    <p
                                        className="
                                            text-sm leading-7
                                            text-white
                                        "
                                    >
                                        {value.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default memo(AboutUs);