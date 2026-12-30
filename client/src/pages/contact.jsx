import { memo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import Footer from "../components/common/footer";
import Navbar from "../components/common/navbar";
import ContactForm from "../components/contact/contact_form";
import Address from "../components/contact/address";

import { DocTitle, warningAlert } from "../utils";
import { showAlert } from "../store/slices/alert_slice";
import { makeSelectUser } from "../store/selectors";

const Contact = () => {
    const user = useSelector(makeSelectUser);

    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        document.title = `${DocTitle}Contact Us`;

        if (!user?.name) {
            dispatch(
                showAlert(
                    warningAlert("Please login to add testimonial.")
                )
            );

            navigate("/login", {
                state: { from: location },
            });
        }
    }, [user?.name, location, dispatch, navigate]);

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

            {/* Main Content */}
            <main
                className="
                    relative isolate flex-1
                    w-full
                    overflow-hidden
                    px-4
                    pb-16 pt-12
                    sm:px-6 sm:pb-20 sm:pt-16
                    lg:px-8 lg:pb-24 lg:pt-20
                "
            >
                {/* Background Decorations */}
                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -right-40 top-0 -z-10
                        h-80 w-80 rounded-full
                        bg-cyan-400/10 blur-3xl
                        dark:bg-cyan-500/10
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        pointer-events-none absolute
                        -left-40 bottom-0 -z-10
                        h-80 w-80 rounded-full
                        bg-blue-400/10 blur-3xl
                        dark:bg-blue-500/10
                    "
                />

                <div className="mx-auto w-full max-w-7xl">

                    {/* Page Heading */}
                    <section
                        className="
                            contact-heading
                            mb-10 text-center
                            sm:mb-12
                        "
                    >
                        <span
                            className="
                                inline-flex items-center
                                rounded-full border
                                border-cyan-200
                                bg-cyan-50
                                px-4 py-2
                                text-xs font-semibold
                                uppercase tracking-[0.18em]
                                text-cyan-700
                                dark:border-cyan-400/20
                                dark:bg-cyan-400/10
                                dark:text-cyan-300
                            "
                        >
                            We'd love to hear from you
                        </span>

                        <h1
                            className="
                                mt-5 text-3xl font-extrabold
                                tracking-tight
                                text-cyan-950
                                sm:text-4xl
                                lg:text-5xl
                                dark:text-white
                            "
                        >
                            Contact Us
                            <span className="mt-2 block text-cyan-500">
                                Let's Start a Conversation
                            </span>
                        </h1>

                        <p
                            className="
                                mx-auto mt-5 max-w-2xl
                                text-sm leading-7
                                text-gray-600
                                sm:text-base
                                dark:text-gray-400
                            "
                        >
                            Have a question, suggestion, or feedback?
                            We're here to help you make academic scheduling
                            simpler and more efficient.
                        </p>
                    </section>

                    {/* Contact Content */}
                    <section
                        aria-label="Contact information and form"
                        className="
                            grid grid-cols-1
                            items-start gap-6
                            md:grid-cols-2
                            md:gap-8
                        "
                    >
                        <div
                            className="
                                contact-item min-w-0
                                rounded-2xl
                                border border-gray-200
                                bg-white p-4
                                shadow-sm
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:shadow-xl
                                sm:p-6
                                dark:border-gray-800
                                dark:bg-gray-900
                                dark:shadow-black/20
                            "
                        >
                            <ContactForm />
                        </div>

                        <div
                            className="
                                contact-item min-w-0
                                rounded-2xl
                                border border-gray-200
                                bg-white p-4
                                shadow-sm
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:shadow-xl
                                sm:p-6
                                dark:border-gray-800
                                dark:bg-gray-900
                                dark:shadow-black/20
                            "
                        >
                            <Address />
                        </div>
                    </section>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default memo(Contact);