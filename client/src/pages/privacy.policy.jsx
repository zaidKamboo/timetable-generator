import { memo } from 'react';
import Navbar from '../components/common/navbar';
import Footer from '../components/common/footer';

const policySections = [
    {
        title: 'Introduction',
        content: (
            <p>
                Welcome to Timetable Generator! This Privacy Policy outlines
                how we collect, use, disclose, and safeguard your information
                when you use our website and services.
            </p>
        ),
    },
    {
        title: 'Information We Collect',
        content: (
            <div className="space-y-5">
                <div>
                    <h3 className="policy-subtitle">Personal Information</h3>
                    <p>
                        Includes name, email address, contact information
                        provided voluntarily by users during account creation
                        or usage.
                    </p>
                </div>

                <div>
                    <h3 className="policy-subtitle">Usage Data</h3>
                    <p>
                        Information on how you interact with our services,
                        such as IP addresses, browser types, pages visited,
                        and timestamps.
                    </p>
                </div>

                <div>
                    <h3 className="policy-subtitle">
                        Cookies and Tracking Technologies
                    </h3>
                    <p>
                        Used for analytics, preferences, and session management.
                    </p>
                </div>
            </div>
        ),
    },
    {
        title: 'How We Use Your Information',
        content: (
            <ul className="policy-list">
                <li>Providing and managing our services.</li>
                <li>Personalizing your experience.</li>
                <li>
                    Communicating with you, including updates and notifications.
                </li>
                <li>Improving our services and conducting research.</li>
            </ul>
        ),
    },
    {
        title: 'Data Sharing and Disclosure',
        content: (
            <ul className="policy-list">
                <li>
                    With service providers and partners for operational purposes.
                </li>
                <li>
                    In response to legal requests or to protect our rights.
                </li>
                <li>
                    With your consent or as otherwise required or permitted by law.
                </li>
            </ul>
        ),
    },
    {
        title: 'Data Security',
        content: (
            <p>
                We implement security measures to protect your information
                from unauthorized access and maintain data accuracy.
            </p>
        ),
    },
    {
        title: 'Your Rights and Choices',
        content: (
            <ul className="policy-list">
                <li>Access your personal information.</li>
                <li>Update or correct your information.</li>
                <li>
                    Request deletion of your data, subject to legal requirements.
                </li>
                <li>
                    Manage communication preferences and opt-out of certain data uses.
                </li>
            </ul>
        ),
    },
    {
        title: "Children's Privacy",
        content: (
            <p>
                Our services are not intended for children under 13. We do not
                knowingly collect personal information from children.
            </p>
        ),
    },
    {
        title: 'Third-Party Links',
        content: (
            <p>
                Our website may contain links to third-party websites or
                services. We are not responsible for the privacy practices
                or content of these third-party sites.
            </p>
        ),
    },
    {
        title: 'International Users',
        content: (
            <p>
                If you access our services from outside the United States,
                please be aware that your information may be transferred to,
                stored, and processed in the United States where our servers
                are located.
            </p>
        ),
    },
    {
        title: 'Changes to This Privacy Policy',
        content: (
            <p>
                We may update this Privacy Policy periodically. We will notify
                you of significant changes through our website or email.
            </p>
        ),
    },
];

const PolicySection = memo(({ title, children, index }) => (
    <section
        className="border-b border-gray-200 dark:border-gray-800 py-6 sm:py-8 last:border-b-0"
        aria-labelledby={`policy-section-${index}`}
    >
        <h2
            id={`policy-section-${index}`}
            className="mb-3 text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
            {title}
        </h2>

        <div className="policy-content text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-300">
            {children}
        </div>
    </section>
));

PolicySection.displayName = 'PolicySection';

const PrivacyPolicy = () => {
    return (
        <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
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
                                Your Privacy Matters
                            </span>

                            <h1 className="text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white sm:text-4xl lg:text-5xl">
                                Privacy Policy
                                <span className="mt-2 block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-blue-400">
                                    Timetable Generator
                                </span>
                            </h1>

                            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base">
                                Learn how we collect, use, and protect your
                                personal information while you use our services.
                            </p>
                        </header>

                        {/* Policy Content */}
                        <article className="rounded-2xl border border-gray-200 bg-white px-5 py-2 shadow-sm dark:border-gray-800 dark:bg-gray-900/80 sm:px-8 lg:px-10">
                            {policySections.map((section, index) => (
                                <PolicySection
                                    key={section.title}
                                    title={section.title}
                                    index={index}
                                >
                                    {section.content}
                                </PolicySection>
                            ))}

                            {/* Contact Section */}
                            <section className="py-6 sm:py-8">
                                <h2 className="mb-3 text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
                                    Contact Us
                                </h2>

                                <div className="space-y-4 text-sm leading-7 text-gray-600 dark:text-gray-300 sm:text-base">
                                    <p>
                                        For questions or concerns about our
                                        Privacy Policy or practices, please
                                        contact us at:
                                    </p>

                                    <a
                                        href="mailto:contactttgen@email.com"
                                        className="inline-flex break-all font-semibold text-cyan-700 transition-colors hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                                    >
                                        contactttgen@email.com
                                    </a>

                                    <div className="border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400 sm:text-sm">
                                        Last updated: January 1, 2024
                                    </div>
                                </div>
                            </section>
                        </article>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default memo(PrivacyPolicy);