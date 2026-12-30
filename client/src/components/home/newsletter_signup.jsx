import { memo, useEffect, useRef } from 'react';
import { MdEmail } from 'react-icons/md';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSelector } from 'react-redux';
import { FaAngleDoubleRight } from 'react-icons/fa';

import { makeSelectDarkMode, makeSelectUser } from '../../store/selectors';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const NewsletterSignup = ({ parentRef }) => {
    const darkMode = useSelector(makeSelectDarkMode);
    const user = useSelector(makeSelectUser);
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const formRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: {
                        trigger: headerRef.current,
                        start: "top 90%",
                        end: "top 70%",
                        scrub: true,
                        markers: false,
                    }
                });

            // Form animation
            gsap.fromTo(formRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 1.2, ease: "power2.out", scrollTrigger: {
                        trigger: formRef.current,
                        start: "top 90%",
                        end: "top 70%",
                        scrub: true,
                        markers: false,
                    }
                });
        });

        return () => {
            ctx.revert();
        };
    }, [parentRef]);

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    return (
        <section
            className={`py-12 transition-colors duration-300 ${darkMode ? 'bg-black/60 text-white' : 'bg-white/60 text-gray-900'}`}
            ref={sectionRef}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2
                    className="text-3xl lg:text-4xl font-bold text-center mb-8"
                    ref={headerRef}
                >
                    Stay Updated
                </h2>
                <p className="text-center mb-8">Subscribe to our newsletter for the latest updates and offers.</p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-center" ref={formRef}>
                    <div className="flex flex-col sm:flex-row w-full sm:w-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className={`px-4 py-2  rounded-t-lg sm:rounded-l-lg sm:rounded-t-none w-full sm:w-auto ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'}`}
                        />
                        <button
                            type="submit"
                            className={`bg-cyan-900 text-white px-4 py-2 rounded-b-lg sm:rounded-r-lg sm:rounded-b-none font-semibold hover:bg-cyan-950 flex items-center justify-center w-full sm:w-auto`}
                        >
                            <MdEmail className="w-6 h-6 mr-2" />
                            Subscribe
                        </button>
                    </div>
                </form>
                {!user?._id &&
                <div className="w-full py-4 flex justify-center mt-8">

                    <button
                        type="submit"
                        onClick={() => navigate("/getStarted")}
                        className={`bg-gradient-to-r from-cyan-950 via-black  to-cyan-950  hover:bg-gradient-to-r hover:from-black hover:via-cyan-950  hover:to-black text-white px-4 py-2 rounded-full font-semibold  flex items-center justify-center w-full sm:w-auto  transition-all duration-100`}
                    >
                        <FaAngleDoubleRight className="w-6 h-6 mr-1" />
                        Get Started
                    </button>
                </div>
                }
            </div>
        </section>
    );
};

export default memo(NewsletterSignup);
