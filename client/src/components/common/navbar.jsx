import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
    BiBarChartAlt2,
    BiMessageSquareDetail,
    BiRightArrowCircle,
    BiGridAlt,
} from "react-icons/bi";

import {
    FaPowerOff,
    FaBars,
    FaTimes,
} from "react-icons/fa";

import { MdWhatshot } from "react-icons/md";

import DarkModeToggleButton from "../home/dark_mode_toggle_button";

import homeLight from "../../assets/images/nav_logo.png";
import homeDark from "../../assets/images/nav_logo_dark.png";

import { logout, resetUser } from "../../store/slices/user_slice";
import { resetTestimonial } from "../../store/slices/testimonial_slice";

import {
    dangerAlert,
    LOGOUT_ROUTE,
    successAlert,
} from "../../utils";

import {
    makeSelectDarkMode,
    makeSelectProfile,
    makeSelectUser,
} from "../../store/selectors";

// ========================================
// NAVBAR COMPONENT
// ========================================

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const user = useSelector(makeSelectUser);
    const profile = useSelector(makeSelectProfile);
    const darkMode = useSelector(makeSelectDarkMode);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // ========================================
    // NAVIGATION ITEMS
    // ========================================

    const navItems = useMemo(
        () => [
            {
                path: "/",
                icon: darkMode ? homeDark : homeLight,
                label: "Home",
            },
            {
                path: "/features",
                icon: <MdWhatshot />,
                label: "Features",
            },
            {
                path: "/contactUs",
                icon: <BiMessageSquareDetail />,
                label: "Contact",
            },
            ...(user?.name
                ? [
                    {
                        path: "/dashboard",
                        icon: <BiBarChartAlt2 />,
                        label: "Dashboard",
                    },
                ]
                : [
                    {
                        path: "/getStarted",
                        icon: <BiRightArrowCircle />,
                        label: "Get Started",
                    },
                ]),
        ],
        [darkMode, user?.name]
    );

    // ========================================
    // MENU HANDLERS
    // ========================================

    const closeMenu = useCallback(() => {
        setIsOpen(false);
    }, []);

    const toggleMenu = useCallback(() => {
        setIsOpen((previous) => !previous);
    }, []);

    // Close menu when route changes / Escape key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [closeMenu]);

    // ========================================
    // LOGOUT HANDLER
    // ========================================

    const handleLogout = useCallback(() => {
        closeMenu();

        dispatch(resetUser());
        dispatch(resetTestimonial());

        navigate("/");

        dispatch(
            logout(
                LOGOUT_ROUTE,
                dangerAlert,
                successAlert
            )
        );
    }, [dispatch, navigate, closeMenu]);

    // ========================================
    // NAVIGATION LINK
    // ========================================

    const renderNavLink = (item, mobile = false) => (
        <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={mobile ? closeMenu : undefined}
            className={({ isActive }) => `
                group flex items-center gap-3
                rounded-xl px-4 py-2.5
                text-sm font-medium
                transition-colors duration-200
                ${isActive
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-gray-300 hover:bg-white/[0.06] hover:text-white"
                }
                ${mobile ? "w-full" : ""}
            `}
        >
            {typeof item.icon === "string" ? (
                <img
                    src={item.icon}
                    alt=""
                    width="22"
                    height="22"
                    className="h-[22px] w-[22px] rounded-full object-contain"
                />
            ) : (
                <span className="text-xl">
                    {item.icon}
                </span>
            )}

            <span>{item.label}</span>
        </NavLink>
    );

    // ========================================
    // LOGOUT BUTTON
    // ========================================

    const LogoutButton = ({ mobile = false }) => (
        <button
            type="button"
            onClick={handleLogout}
            className={`
                flex items-center gap-3
                rounded-xl px-4 py-2.5
                text-sm font-medium
                text-gray-300
                transition-colors duration-200
                hover:bg-red-500/10 hover:text-red-400
                ${mobile ? "w-full" : ""}
            `}
        >
            {profile?.avatar ? (
                <img
                    src={profile.avatar}
                    alt=""
                    width="24"
                    height="24"
                    loading="lazy"
                    className="h-6 w-6 rounded-full object-cover"
                />
            ) : (
                <FaPowerOff className="text-lg" />
            )}

            <span>Log Out</span>
        </button>
    );

    // ========================================
    // RENDER
    // ========================================

    return (
        <header
            className={`
                sticky top-0 z-50
                w-full
                border-b border-white/[0.08]
                bg-cyan-950/95
                shadow-lg shadow-black/10
                ${darkMode ? "dark" : ""}
            `}
        >
            {/* ========================================
                DESKTOP NAVBAR
            ======================================== */}

            <div className="
                mx-auto hidden max-w-7xl
                items-center justify-between
                px-6 py-4
                lg:flex
            ">

                {/* Logo */}
                <NavLink
                    to="/"
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="
                        flex h-10 w-10 items-center justify-center
                        rounded-xl bg-cyan-400/10
                        text-cyan-300
                    ">
                        <BiGridAlt className="text-2xl" />
                    </div>

                    <span className="
                        text-xl font-bold tracking-tight
                        text-white
                    ">
                        Timetable
                        <span className="text-cyan-400"> Generator</span>
                    </span>
                </NavLink>

                {/* Navigation */}
                <nav
                    aria-label="Main navigation"
                    className="flex items-center gap-2"
                >
                    {navItems.map((item) =>
                        renderNavLink(item)
                    )}

                    {user?.name && (
                        <LogoutButton />
                    )}

                    <div className="ml-2 border-l border-white/10 pl-4">
                        <DarkModeToggleButton />
                    </div>
                </nav>
            </div>

            {/* ========================================
                MOBILE / TABLET NAVBAR
            ======================================== */}

            <div className="
                flex items-center justify-between
                px-4 py-3
                lg:hidden
            ">

                {/* Mobile Logo */}
                <NavLink
                    to="/"
                    onClick={closeMenu}
                    className="flex items-center gap-2"
                >
                    <BiGridAlt className="text-2xl text-cyan-400" />

                    <span className="text-lg font-bold text-white">
                        Timetable
                        <span className="text-cyan-400"> Generator</span>
                    </span>
                </NavLink>

                {/* Mobile Actions */}
                <div className="flex items-center gap-3">
                    <DarkModeToggleButton />

                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        className="
                            flex h-10 w-10 items-center justify-center
                            rounded-xl border border-white/10
                            bg-white/[0.06]
                            text-white
                            transition-colors
                            hover:bg-white/10
                        "
                    >
                        {isOpen ? (
                            <FaTimes className="text-lg" />
                        ) : (
                            <FaBars className="text-lg" />
                        )}
                    </button>
                </div>
            </div>

            {/* ========================================
                MOBILE OVERLAY
            ======================================== */}

            <div
                aria-hidden={!isOpen}
                onClick={closeMenu}
                className={`
                    fixed inset-0 z-40
                    bg-black/60
                    transition-opacity duration-200
                    lg:hidden
                    ${isOpen
                        ? "visible opacity-100"
                        : "invisible pointer-events-none opacity-0"
                    }
                `}
            />

            {/* ========================================
                MOBILE SIDEBAR
            ======================================== */}

            <aside
                id="mobile-navigation"
                aria-label="Mobile navigation"
                aria-hidden={!isOpen}
                className={`
                    fixed right-0 top-0 z-50
                    flex h-dvh w-[min(85vw,340px)]
                    flex-col
                    border-l border-white/10
                    bg-[#071827]
                    shadow-2xl
                    transition-transform duration-300
                    ease-out
                    lg:hidden
                    ${isOpen
                        ? "translate-x-0"
                        : "translate-x-full pointer-events-none"
                    }
                `}
            >

                {/* Sidebar Header */}
                <div className="
                    flex items-center justify-between
                    border-b border-white/10
                    px-6 py-5
                ">
                    <div>
                        <p className="text-lg font-bold text-white">
                            Navigation
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            Explore the platform
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close navigation"
                        className="
                            flex h-9 w-9 items-center justify-center
                            rounded-lg bg-white/[0.06]
                            text-gray-300
                            hover:bg-white/10 hover:text-white
                        "
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
                    <p className="
                        mb-4 px-4 text-[11px]
                        font-semibold uppercase
                        tracking-[0.2em] text-gray-500
                    ">
                        Menu
                    </p>

                    {navItems.map((item) =>
                        renderNavLink(item, true)
                    )}

                    {user?.name && (
                        <div className="mt-4 border-t border-white/10 pt-4">
                            <LogoutButton mobile />
                        </div>
                    )}
                </nav>

                {/* Sidebar Footer */}
                <div className="
                    border-t border-white/10
                    px-6 py-5
                ">
                    <p className="text-xs text-gray-500">
                        Timetable Generator
                    </p>

                    <p className="mt-1 text-[11px] text-gray-600">
                        Simplifying academic scheduling.
                    </p>
                </div>
            </aside>
        </header>
    );
};

export default memo(Navbar);