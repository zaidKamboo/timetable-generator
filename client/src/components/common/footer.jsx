import { memo } from "react";
import { NavLink } from "react-router-dom";

import { RiLockPasswordLine } from "react-icons/ri";
import { AiOutlineFileText } from "react-icons/ai";
import { FaRegEnvelope } from "react-icons/fa";
import { BiGridAlt } from "react-icons/bi";

const navItems = [
    {
        to: "/privacyPolicy",
        icon: RiLockPasswordLine,
        label: "Privacy Policy",
    },
    {
        to: "/termsOfService",
        icon: AiOutlineFileText,
        label: "Terms of Service",
    },
    {
        to: "/contactUs",
        icon: FaRegEnvelope,
        label: "Contact",
    },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="
                relative overflow-hidden
                border-t border-white/[0.08]
                bg-cyan-950
                text-gray-300
                dark:bg-[#010409]
            "
        >
            {/* Subtle background decoration */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -bottom-24 left-1/4
                    h-48 w-48 rounded-full
                    bg-cyan-500/[0.05] blur-3xl
                "
            />

            <div className="
                relative z-10 mx-auto
                max-w-7xl
                px-5 sm:px-6 lg:px-8
            ">

                {/* Main Footer Content */}
                <div className="
                    grid grid-cols-1 gap-10
                    py-10 sm:py-12
                    md:grid-cols-2
                    md:items-center
                ">

                    {/* Brand Section */}
                    <div className="
                        flex flex-col items-center
                        text-center
                        md:items-start md:text-left
                    ">
                        <NavLink
                            to="/"
                            aria-label="Timetable Generator Home"
                            className="
                                inline-flex items-center gap-3
                                group
                            "
                        >
                            <span className="
                                flex h-10 w-10 items-center
                                justify-center rounded-xl
                                border border-cyan-400/20
                                bg-cyan-400/10
                                text-cyan-300
                                transition-colors duration-200
                                group-hover:bg-cyan-400/20
                            ">
                                <BiGridAlt className="text-2xl" />
                            </span>

                            <span className="
                                text-lg font-bold
                                tracking-tight text-white
                            ">
                                Timetable
                                <span className="text-cyan-400">
                                    {" "}Generator
                                </span>
                            </span>
                        </NavLink>

                        <p className="
                            mt-4 max-w-sm
                            text-sm leading-6
                            text-gray-400
                        ">
                            Simplifying academic scheduling
                            through smarter planning,
                            better organization and collaboration.
                        </p>
                    </div>

                    {/* Navigation Section */}
                    <div className="
                        flex flex-col items-center
                        md:items-end
                    ">
                        <p className="
                            mb-4 text-xs font-semibold
                            uppercase tracking-[0.2em]
                            text-gray-500
                        ">
                            Quick Links
                        </p>

                        <nav
                            aria-label="Footer navigation"
                            className="
                                flex flex-wrap
                                items-center justify-center
                                gap-x-6 gap-y-4
                                md:justify-end
                            "
                        >
                            {navItems.map(({ to, icon: Icon, label }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    className={({ isActive }) => `
                                        group inline-flex items-center
                                        gap-2 text-sm
                                        transition-colors duration-200
                                        ${isActive
                                            ? "text-cyan-300"
                                            : "text-gray-400 hover:text-cyan-300"
                                        }
                                    `}
                                >
                                    <Icon
                                        className="
                                            text-base
                                            transition-transform duration-200
                                            group-hover:-translate-y-0.5
                                        "
                                        aria-hidden="true"
                                    />

                                    <span>{label}</span>
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-white/[0.08]" />

                {/* Bottom Footer */}
                <div className="
                    flex flex-col items-center
                    justify-between gap-3
                    py-6
                    text-center
                    sm:flex-row sm:text-left
                ">
                    <p className="text-xs text-gray-500 sm:text-sm">
                        &copy; {currentYear} Timetable Generator.
                        All rights reserved.
                    </p>

                    <p className="
                        text-xs text-gray-500
                        sm:text-sm
                    ">
                        Built for smarter academic planning.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default memo(Footer);