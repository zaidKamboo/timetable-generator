import { memo } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/common/footer';
import Navbar from '../components/common/navbar';

const termsSections = [
    {
        heading: 'Introduction',
        text: 'Welcome to Timetable Generator! These terms outline how you may use our services.',
    },
    {
        heading: 'Use of Service',
        text: 'You agree to use the Timetable Generator service only for lawful purposes and in a way that does not infringe the rights of others.',
    },
    {
        heading: 'Accountability',
        text: 'You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or account.',
    },
    {
        heading: 'Privacy',
        text: (
            <>
                Please review our{' '}
                <Link
                    to="/privacyPolicy"
                    className="font-semibold text-cyan-700 transition-colors hover:text-cyan-500 hover:underline dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                    Privacy Policy
                </Link>{' '}
                for information on how we collect, use, and disclose your
                personal information.
            </>
        ),
    },
    {
        heading: 'Intellectual Property',
        text: 'The Timetable Generator and its original content, features, and functionality are owned by Timetable Manager and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.',
    },
    {
        heading: 'Disclaimers',
        text: 'Your use of the Timetable Generator is at your sole risk. The service is provided on an "as is" and "as available" basis. Timetable Manager does not warrant that the service will be uninterrupted, timely, secure, or error-free.',
    },
    {
        heading: 'Governing Law',
        text: 'These terms and conditions are governed by and construed in accordance with the laws of [Your Jurisdiction], and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.',
    },
    {
        heading: 'Contact Us',
        text: (
            <>
                For questions or concerns about our Terms of Service, please
                contact us at{' '}
                <a
                    href="mailto:contactttgen@email.com"
                    className="break-all font-semibold text-cyan-700 transition-colors hover:text-cyan-500 hover:underline dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                    contactttgen@email.com
                </a>
                .
            </>
        ),
    },
];

const TermsSection = memo(({ heading, text, index }) => (
    <section
        className="border-b border-gray-200 py-6 last:border-b-0 dark:border-gray-800 sm:py-8"
        aria-labelledby={`terms-section-${index}`}
    >
        <h2
            id={`terms-section-${index}`}
            className="mb-3 text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl"
        >
            {heading}
        </h2>

        <div className="text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
            {text}
        </div>
    </section>
));

TermsSection.displayName = 'TermsSection';

const TermsOfService = () => (
    <div className="flex min-h-screen flex-col bg-gray-50 transition-colors duration-300 dark:bg-gray-950">
        <Navbar />

        <main className="flex-1 w-full">
            <div className="relative isolate overflow-hidden">
                {/* Background decoration */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl"
                />

                <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">

                    {/* Page Header */}
                    <header className="mb-8 text-center sm:mb-12">
                        <span className="mb-4 inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-800 dark:border-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-300">
                            Terms & Conditions
                        </span>

                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white sm:text-4xl lg:text-5xl">
                            Terms of Service
                            <span className="mt-2 block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-blue-400">
                                Timetable Generator
                            </span>
                        </h1>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base">
                            Please read these terms carefully before using
                            Timetable Generator and its services.
                        </p>
                    </header>

                    {/* Terms Content */}
                    <article className="rounded-2xl border border-gray-200 bg-white px-5 py-2 shadow-sm dark:border-gray-800 dark:bg-gray-900/80 sm:px-8 lg:px-10">
                        {termsSections.map(({ heading, text }, index) => (
                            <TermsSection
                                key={heading}
                                heading={heading}
                                text={text}
                                index={index}
                            />
                        ))}

                        {/* Last Updated */}
                        <div className="border-t border-gray-200 py-5 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:text-sm">
                            Last updated: January 1, 2024
                        </div>
                    </article>
                </div>
            </div>
        </main>

        <Footer />
    </div>
);

export default memo(TermsOfService);