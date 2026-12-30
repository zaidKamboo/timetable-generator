import { memo, useEffect, useRef } from 'react';
import { BiTime, BiNotification, BiBarChartAlt } from 'react-icons/bi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const featuresData = [
    {
        icon: <BiTime className="h-12 w-12 mx-auto" />,
        title: "Easy Scheduling",
        description: "Quickly schedule lectures and manage timetables with our easy-to-use interface.",
    },
    {
        icon: <BiNotification className="h-12 w-12 mx-auto" />,
        title: "Real-Time Updates",
        description: "Get real-time updates and notifications for any changes in the timetable.",
    },
    {
        icon: <BiBarChartAlt className="h-12 w-12 mx-auto" />,
        title: "Analytics",
        description: "Analyze attendance, lecture effectiveness, and other metrics with our built-in analytics tools.",
    }
];

const Features = () => {
    const sectionRef = useRef(null);
    const cardRefs = useRef([]);
    const headerRef = useRef(null);
    cardRefs.current = [];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: -50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: "top 90%",
                        end: "top 60%",
                        scrub: 1,
                    }
                }
            );

            
            cardRefs.current.forEach((el) => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        end: "bottom 30%",
                        scrub: 1,
                        toggleActions: "play none none reverse",
                    }
                });

                tl.fromTo(el, { opacity: 0, y: 50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" })
                    .fromTo(el.querySelector('.text-blue-400'), { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
                    .fromTo(el.querySelector('p'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 0.5);
            });
        });

        return () => {
            ctx.revert();
        };
    }, []);

    const addToRefs = (el) => {
        if (el && !cardRefs.current.includes(el)) {
            cardRefs.current.push(el);
        }
    };

    return (
        <section className="relative py-12 px-4 sm:px-6 lg:px-8">
            <div className="absolute inset-0">
                <div className="w-full h-full bg-transparent" />
            </div>
            <div className="relative max-w-7xl mx-auto">
                <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-100 mb-12" ref={headerRef}>
                    Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuresData.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-gray-800/10 p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300"
                            ref={addToRefs}
                        >
                            <div className="text-blue-400 mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-center text-gray-100 mb-4">{feature.title}</h3>
                            <p className="text-center text-gray-300">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default memo(Features);
