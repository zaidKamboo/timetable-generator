import { memo, useEffect, useRef } from "react";
import {
    MdPerson,
    MdStar,
    MdStarBorder,
    MdVerified,
    MdFormatQuote,
    MdFormatQuote as MdQuote,
} from "react-icons/md";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ========================================
// TEMPORARY HARDCODED TESTIMONIALS
// Replace with API data when backend is ready
// ========================================

const dummyTestimonials = [
    {
        _id: "1",
        user: { name: "Rahul Sharma", isActive: true },
        message:
            "Timetable Generator has made managing our college schedule incredibly easy. The interface is clean and the experience is smooth.",
        rating: 5,
        updatedAt: "2026-11-15",
    },
    {
        _id: "2",
        user: { name: "Priya Patel", isActive: true },
        message:
            "I love how easily we can organize lectures, manage subjects and coordinate with other faculty members. A really useful platform!",
        rating: 5,
        updatedAt: "2026-11-20",
    },
    {
        _id: "3",
        user: { name: "Amit Verma", isActive: true },
        message:
            "The collaborative timetable feature is excellent. Our department can now work together without unnecessary communication gaps.",
        rating: 4,
        updatedAt: "2026-11-25",
    },
    {
        _id: "4",
        user: { name: "Sneha Kulkarni", isActive: true },
        message:
            "A simple yet powerful solution for academic scheduling. It saves time and makes timetable management much more organized.",
        rating: 5,
        updatedAt: "2026-12-01",
    },
    {
        _id: "5",
        user: { name: "Rohan Mehta", isActive: true },
        message:
            "The user experience is impressive. Everything is accessible, and managing multiple classes has become much easier.",
        rating: 4,
        updatedAt: "2026-12-05",
    },
    {
        _id: "6",
        user: { name: "Ananya Deshmukh", isActive: true },
        message:
            "Finally, a platform that simplifies academic timetable management. The interface and overall functionality are excellent.",
        rating: 5,
        updatedAt: "2026-12-10",
    },
    {
        _id: "7",
        user: { name: "Karan Singh", isActive: true },
        message:
            "Managing schedules and collaborating with colleagues has never been this convenient. Highly useful for educational institutions.",
        rating: 5,
        updatedAt: "2026-12-15",
    },
    {
        _id: "8",
        user: { name: "Neha Joshi", isActive: true },
        message:
            "A well-designed application that addresses real scheduling problems. Looking forward to seeing more features in the future!",
        rating: 4,
        updatedAt: "2026-12-20",
    },
];

// ========================================
// CONSTANTS
// ========================================

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
});

// ========================================
// RATING COMPONENT
// ========================================

const Rating = memo(({ rating = 5 }) => {
    const safeRating = Math.min(5, Math.max(0, rating));

    return (
        <div
            className="flex items-center gap-1"
            aria-label={`${safeRating} out of 5 stars`}
        >
            {Array.from({ length: 5 }, (_, index) =>
                index < safeRating ? (
                    <MdStar
                        key={index}
                        className="text-amber-400 text-lg"
                        aria-hidden="true"
                    />
                ) : (
                    <MdStarBorder
                        key={index}
                        className="text-gray-600 text-lg"
                        aria-hidden="true"
                    />
                )
            )}
        </div>
    );
});

Rating.displayName = "Rating";

// ========================================
// TESTIMONIAL CARD
// ========================================

const TestimonialCard = memo(({ testimonial, cardRef }) => {
    const { user, message, rating, updatedAt } = testimonial;

    const initials = user.name
        .split(" ")
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    const formattedDate = dateFormatter.format(
        new Date(`${updatedAt}T00:00:00`)
    );

    return (
        <article
            ref={cardRef}
            className="
                testimonial-card
                group relative flex h-full flex-col
                overflow-hidden rounded-2xl
                border border-white/[0.08]
                bg-[#111827]
                p-6 sm:p-7
                transition-colors duration-300
                hover:border-blue-500/40
            "
        >
            {/* Decorative quote */}
            <MdFormatQuote
                className="
                    absolute right-5 top-5
                    text-5xl text-blue-500/10
                    transition-colors duration-300
                    group-hover:text-blue-500/20
                "
                aria-hidden="true"
            />

            {/* User information */}
            <div className="relative z-10 flex items-center gap-4">
                <div
                    className="
                        flex h-12 w-12 shrink-0 items-center justify-center
                        rounded-xl border border-blue-400/20
                        bg-blue-500/10
                        text-sm font-bold tracking-wide text-blue-400
                    "
                    aria-hidden="true"
                >
                    {initials || <MdPerson className="text-2xl" />}
                </div>

                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-base font-semibold text-white">
                            {user.name}
                        </h3>

                        {user.isActive && (
                            <MdVerified
                                className="shrink-0 text-blue-400"
                                title="Verified user"
                                aria-label="Verified user"
                            />
                        )}
                    </div>

                    <p className="mt-0.5 text-xs text-gray-500">
                        Verified User
                    </p>
                </div>
            </div>

            {/* Rating */}
            <div className="mb-5 mt-6">
                <Rating rating={rating} />
            </div>

            {/* Testimonial message */}
            <blockquote className="relative flex-1">
                <p className="text-sm leading-7 text-gray-300 sm:text-base">
                    "{message}"
                </p>
            </blockquote>

            {/* Footer */}
            <div
                className="
                    mt-7 flex items-center justify-between
                    border-t border-white/[0.07]
                    pt-5
                "
            >
                <time
                    dateTime={updatedAt}
                    className="text-xs text-gray-500"
                >
                    {formattedDate}
                </time>

                <span
                    className="
                        inline-flex items-center gap-2
                        rounded-full border border-emerald-400/15
                        bg-emerald-400/[0.07]
                        px-3 py-1.5
                        text-[11px] font-medium text-emerald-400
                    "
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Active Member
                </span>
            </div>
        </article>
    );
});

TestimonialCard.displayName = "TestimonialCard";

// ========================================
// MAIN TESTIMONIAL COMPONENT
// ========================================

const Testimonials = ({ parentRef }) => {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const ctx = gsap.context(() => {
            const cards = cardRefs.current.filter(Boolean);

            // Header animation
            gsap.fromTo(
                headerRef.current,
                {
                    opacity: 0,
                    y: 30,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: "top 88%",
                        once: true,
                    },
                }
            );

            // Single staggered animation for all cards
            gsap.fromTo(
                cards,
                {
                    opacity: 0,
                    y: 35,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 78%",
                        once: true,
                    },
                }
            );
        }, section);

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden py-20 sm:py-24"
        >
            {/* Subtle background decoration */}
            <div
                className="
                    pointer-events-none absolute -left-40 top-20
                    h-72 w-72 rounded-full
                    bg-blue-600/[0.06] blur-3xl
                "
                aria-hidden="true"
            />

            <div
                className="
                    pointer-events-none absolute -right-40 bottom-0
                    h-72 w-72 rounded-full
                    bg-indigo-600/[0.06] blur-3xl
                "
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div
                    ref={headerRef}
                    className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
                >
                    <span
                        className="
                            inline-flex items-center gap-2
                            rounded-full border border-blue-400/20
                            bg-blue-500/[0.08]
                            px-4 py-2
                            text-xs font-semibold uppercase
                            tracking-[0.2em] text-blue-400
                        "
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                        Testimonials
                    </span>

                    <h2
                        className="
                            mt-6 text-3xl font-bold tracking-tight
                            text-white sm:text-4xl md:text-5xl
                        "
                    >
                        Trusted by People,
                        <span className="block mt-2 text-blue-400">
                            Loved for Simplicity.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Discover how Timetable Generator helps educational
                        institutions simplify academic scheduling,
                        improve collaboration and save valuable time.
                    </p>

                    <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-blue-500" />
                </div>

                {/* Testimonial Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:gap-6">
                    {dummyTestimonials.map((testimonial, index) => (
                        <TestimonialCard
                            key={testimonial._id}
                            testimonial={testimonial}
                            cardRef={(element) => {
                                cardRefs.current[index] = element;
                            }}
                        />
                    ))}
                </div>

                {/* Bottom Note */}
                <div className="mt-12 text-center">
                    <p className="text-xs text-gray-500 sm:text-sm">
                        Real experiences. Better scheduling. Smarter collaboration.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default memo(Testimonials);