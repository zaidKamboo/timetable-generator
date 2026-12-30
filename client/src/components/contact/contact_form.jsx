import { memo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BiSend } from "react-icons/bi";

import { addMessage } from "../../store/slices/messages_slice";
import { makeSelectUser } from "../../store/selectors";

const initialErrors = {
    name: "",
    email: "",
    message: "",
};

const inputStyles = `
    mt-2 block w-full rounded-xl
    border border-gray-200
    bg-white px-4 py-3
    text-sm text-gray-900
    placeholder:text-gray-400
    shadow-sm outline-none
    transition-all duration-200
    hover:border-cyan-300
    focus:border-cyan-500
    focus:ring-4 focus:ring-cyan-500/10
    dark:border-gray-700
    dark:bg-gray-900
    dark:text-gray-100
    dark:placeholder:text-gray-500
    dark:hover:border-cyan-700
    dark:focus:border-cyan-400
    dark:focus:ring-cyan-400/10
`;

const labelStyles = `
    block text-sm font-semibold
    text-gray-700
    dark:text-gray-300
`;

const ContactForm = () => {
    const user = useSelector(makeSelectUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        message: "",
    });

    const [errors, setErrors] = useState(initialErrors);

    const handleChange = (e) => {
        const { id, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [id]: value,
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            [id]: "",
        }));
    };

    const validate = () => {
        const newErrors = {
            name: "",
            email: "",
            message: "",
        };

        const name = formData.name.trim();
        const email = formData.email.trim();
        const message = formData.message.trim();

        if (!name) {
            newErrors.name = "Name is required.";
        } else if (name.length < 2 || name.length > 50) {
            newErrors.name = "Name must be between 2 and 50 characters.";
        }

        if (!email) {
            newErrors.email = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Email is invalid.";
        } else if (email.length < 5 || email.length > 100) {
            newErrors.email = "Email must be between 5 and 100 characters.";
        }

        if (!message) {
            newErrors.message = "Message is required.";
        } else if (message.length < 10 || message.length > 500) {
            newErrors.message = "Message must be between 10 and 500 characters.";
        }

        setErrors(newErrors);

        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            const data = {
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim(),
                message: formData.message.trim(),
            };

            dispatch(addMessage(data, navigate));
        }
    };

    return (
        <div
            className="
                h-full rounded-2xl
                border border-gray-200
                bg-gray-50 p-5
                shadow-sm
                transition-colors duration-300
                sm:p-7
                dark:border-gray-700
                dark:bg-gray-800/70
            "
        >
            {/* Header */}
            <div className="mb-7">
                <span
                    className="
                        inline-flex items-center
                        rounded-lg bg-cyan-100
                        px-3 py-1.5
                        text-xs font-semibold
                        uppercase tracking-wider
                        text-cyan-800
                        dark:bg-cyan-400/10
                        dark:text-cyan-300
                    "
                >
                    Contact Form
                </span>

                <h3
                    className="
                        mt-4 text-2xl font-bold
                        tracking-tight text-gray-900
                        dark:text-white
                    "
                >
                    Get in Touch
                </h3>

                <p className="
                    mt-2 text-sm leading-6
                    text-gray-500
                    dark:text-gray-400
                ">
                    Fill out the form below and we'll get back to you.
                </p>
            </div>

            {/* Form */}
            <form
                className="space-y-5"
                onSubmit={handleSubmit}
                noValidate
            >
                {/* Name */}
                <div>
                    <label htmlFor="name" className={labelStyles}>
                        Your Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        placeholder="Enter your full name"
                        className={inputStyles}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength={2}
                        maxLength={50}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                    />

                    {errors.name && (
                        <p
                            id="name-error"
                            role="alert"
                            className="mt-2 text-xs font-medium text-red-500"
                        >
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label htmlFor="email" className={labelStyles}>
                        Email Address
                    </label>

                    <input
                        type="email"
                        id="email"
                        placeholder="you@example.com"
                        className={inputStyles}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        minLength={5}
                        maxLength={100}
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                    />

                    {errors.email && (
                        <p
                            id="email-error"
                            role="alert"
                            className="mt-2 text-xs font-medium text-red-500"
                        >
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Message */}
                <div>
                    <div className="flex items-center justify-between gap-2">
                        <label htmlFor="message" className={labelStyles}>
                            Your Message
                        </label>

                        <span className="
                            text-xs text-gray-400
                            dark:text-gray-500
                        ">
                            {formData.message.length}/500
                        </span>
                    </div>

                    <textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us how we can help you..."
                        className={`${inputStyles} resize-y min-h-[140px]`}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        minLength={10}
                        maxLength={500}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                            errors.message ? "message-error" : undefined
                        }
                    />

                    {errors.message && (
                        <p
                            id="message-error"
                            role="alert"
                            className="mt-2 text-xs font-medium text-red-500"
                        >
                            {errors.message}
                        </p>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="
                        group inline-flex w-full
                        items-center justify-center
                        gap-2 rounded-xl
                        bg-cyan-800 px-5 py-3.5
                        text-sm font-semibold text-white
                        shadow-lg shadow-cyan-900/10
                        transition-all duration-200
                        hover:-translate-y-0.5
                        hover:bg-cyan-950
                        hover:shadow-cyan-900/20
                        focus:outline-none
                        focus:ring-4 focus:ring-cyan-500/20
                        active:translate-y-0
                        sm:w-auto
                        dark:bg-cyan-600
                        dark:hover:bg-cyan-500
                        dark:shadow-cyan-950/30
                    "
                >
                    Send Message

                    <BiSend
                        className="
                            text-lg transition-transform
                            duration-200
                            group-hover:translate-x-1
                        "
                    />
                </button>
            </form>
        </div>
    );
};

export default memo(ContactForm);