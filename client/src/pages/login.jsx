import { memo, useEffect } from "react";

import LoginForm from "../components/login/login_form";
import Navbar from "../components/common/navbar";
import Footer from "../components/common/footer";

import { DocTitle } from "../utils";

const LoginPage = () => {
    useEffect(() => {
        document.title = `${DocTitle}Login`;
    }, []);

    return (
        <div
            className="
                flex min-h-screen flex-col
                overflow-x-hidden
                bg-gray-50 text-gray-900
                transition-colors duration-300
                dark:bg-gray-950 dark:text-gray-100
            "
        >
            <Navbar />

            <main
                className="
                    relative isolate flex flex-1
                    w-full items-center justify-center
                    overflow-hidden
                    px-4 py-12
                    sm:px-6 sm:py-16
                "
            >
                {/* Background Decorations */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -right-32 top-0 -z-10
                        h-80 w-80 rounded-full
                        bg-cyan-400/10 blur-3xl
                        dark:bg-cyan-500/10
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -bottom-32 -left-32 -z-10
                        h-80 w-80 rounded-full
                        bg-blue-400/10 blur-3xl
                        dark:bg-blue-500/10
                    "
                />

                {/* Login Card */}
                <section
                    className="
                        login-card w-full max-w-md
                        rounded-2xl
                        border border-gray-200
                        bg-white p-6
                        shadow-xl shadow-gray-200/50
                        transition-colors duration-300
                        sm:p-8
                        dark:border-gray-800
                        dark:bg-gray-900
                        dark:shadow-black/20
                    "
                >
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <span
                            className="
                                inline-flex items-center
                                rounded-full
                                border border-cyan-200
                                bg-cyan-50
                                px-4 py-1.5
                                text-xs font-semibold
                                uppercase tracking-wider
                                text-cyan-700
                                dark:border-cyan-400/20
                                dark:bg-cyan-400/10
                                dark:text-cyan-300
                            "
                        >
                            Welcome Back
                        </span>

                        <h1
                            className="
                                mt-5 text-2xl font-extrabold
                                tracking-tight
                                text-cyan-950
                                sm:text-3xl
                                dark:text-white
                            "
                        >
                            Please Login to Continue
                        </h1>

                        <p
                            className="
                                mt-3 text-sm leading-6
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Sign in to manage your academic timetables.
                        </p>
                    </div>

                    <LoginForm />
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default memo(LoginPage);