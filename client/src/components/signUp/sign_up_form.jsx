import { memo, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
    MdVisibility,
    MdVisibilityOff,
    MdPersonAddAlt1,
} from "react-icons/md";

import { showAlert } from "../../store/slices/alert_slice";
import { signup } from "../../store/slices/user_slice";
import { dangerAlert } from "../../utils";

const initialFormData = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
};

const inputStyles = `
    block w-full rounded-xl
    border border-gray-200
    bg-gray-50 px-4 py-3
    text-sm text-gray-900
    placeholder:text-gray-400
    shadow-sm outline-none
    transition-all duration-200
    hover:border-cyan-300
    focus:border-cyan-500
    focus:ring-4 focus:ring-cyan-500/10
    dark:border-gray-700
    dark:bg-gray-950
    dark:text-gray-100
    dark:placeholder:text-gray-500
    dark:hover:border-cyan-700
    dark:focus:border-cyan-400
    dark:focus:ring-cyan-400/10
`;

const labelStyles = `
    mb-2 block text-sm font-semibold
    text-gray-700
    dark:text-gray-300
`;

const PasswordToggle = memo(({ visible, onToggle, label }) => (
    <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? `Hide ${label}` : `Show ${label}`}
        className="
            absolute right-3 top-1/2
            -translate-y-1/2
            rounded-lg p-2
            text-gray-400
            transition-colors
            hover:bg-gray-100 hover:text-cyan-700
            focus:outline-none
            focus:ring-2 focus:ring-cyan-500/30
            dark:hover:bg-gray-800
            dark:hover:text-cyan-400
        "
    >
        {visible ? (
            <MdVisibilityOff className="text-xl" />
        ) : (
            <MdVisibility className="text-xl" />
        )}
    </button>
));

const SignUpForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const name = formData.name.trim();
        const email = formData.email.trim();

        if (!name) {
            newErrors.name = "Name is required.";
        } else if (name.length < 4 || name.length > 25) {
            newErrors.name = "Name must be between 4 and 25 characters.";
        }

        if (!email) {
            newErrors.email = "Email is required.";
        } else if (!emailRegex.test(email)) {
            newErrors.email = "Please enter a valid email address.";
        } else if (email.length < 4 || email.length > 30) {
            newErrors.email = "Email must be between 4 and 30 characters.";
        }

        if (!formData.password) {
            newErrors.password = "Password is required.";
        } else if (
            formData.password.length < 4 ||
            formData.password.length > 12
        ) {
            newErrors.password =
                "Password must be between 4 and 12 characters.";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password.";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            dispatch(
                showAlert(
                    dangerAlert(
                        "Please check all fields are correctly filled."
                    )
                )
            );
            return;
        }

        const data = {
            ...formData,
            name: formData.name.trim(),
            email: formData.email.trim(),
        };

        dispatch(signup(data, navigate));
    };

    // Visual password strength indicator
    const getPasswordStrength = () => {
        const password = formData.password;

        if (!password) return 0;
        if (password.length < 4) return 1;
        if (password.length < 7) return 2;
        if (password.length < 10) return 3;

        return 4;
    };

    const passwordStrength = getPasswordStrength();

    const strengthLabels = [
        "",
        "Weak",
        "Fair",
        "Good",
        "Strong",
    ];

    const strengthStyles = [
        "",
        "bg-red-500",
        "bg-orange-500",
        "bg-yellow-500",
        "bg-green-500",
    ];

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
        >
            {/* Name */}
            <div>
                <label htmlFor="name" className={labelStyles}>
                    Full Name
                </label>

                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputStyles}
                    autoComplete="name"
                    minLength={4}
                    maxLength={25}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                        errors.name ? "signup-name-error" : undefined
                    }
                />

                {errors.name && (
                    <p
                        id="signup-name-error"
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
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputStyles}
                    autoComplete="email"
                    minLength={4}
                    maxLength={30}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                        errors.email ? "signup-email-error" : undefined
                    }
                />

                {errors.email && (
                    <p
                        id="signup-email-error"
                        role="alert"
                        className="mt-2 text-xs font-medium text-red-500"
                    >
                        {errors.email}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <label htmlFor="password" className={labelStyles}>
                    Password
                </label>

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`${inputStyles} pr-12`}
                        autoComplete="new-password"
                        minLength={4}
                        maxLength={12}
                        required
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password
                                ? "signup-password-error"
                                : undefined
                        }
                    />

                    <PasswordToggle
                        visible={showPassword}
                        onToggle={() =>
                            setShowPassword((prev) => !prev)
                        }
                        label="password"
                    />
                </div>

                {errors.password && (
                    <p
                        id="signup-password-error"
                        role="alert"
                        className="mt-2 text-xs font-medium text-red-500"
                    >
                        {errors.password}
                    </p>
                )}

                {/* Password Strength */}
                {formData.password && (
                    <div className="mt-3">
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                Password strength
                            </span>

                            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                                {strengthLabels[passwordStrength]}
                            </span>
                        </div>

                        <div className="mt-2 flex gap-1.5">
                            {[1, 2, 3, 4].map((level) => (
                                <div
                                    key={level}
                                    className={`
                                        h-1.5 flex-1 rounded-full
                                        transition-colors duration-300
                                        ${level <= passwordStrength
                                            ? strengthStyles[passwordStrength]
                                            : "bg-gray-200 dark:bg-gray-700"
                                        }
                                    `}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Confirm Password */}
            <div>
                <label
                    htmlFor="confirmPassword"
                    className={labelStyles}
                >
                    Confirm Password
                </label>

                <div className="relative">
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={`${inputStyles} pr-12`}
                        autoComplete="new-password"
                        minLength={4}
                        maxLength={12}
                        required
                        aria-invalid={Boolean(errors.confirmPassword)}
                        aria-describedby={
                            errors.confirmPassword
                                ? "signup-confirm-error"
                                : undefined
                        }
                    />

                    <PasswordToggle
                        visible={showConfirmPassword}
                        onToggle={() =>
                            setShowConfirmPassword((prev) => !prev)
                        }
                        label="confirm password"
                    />
                </div>

                {errors.confirmPassword && (
                    <p
                        id="signup-confirm-error"
                        role="alert"
                        className="mt-2 text-xs font-medium text-red-500"
                    >
                        {errors.confirmPassword}
                    </p>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="
                    group flex w-full
                    items-center justify-center gap-2
                    rounded-xl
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
                    dark:bg-cyan-600
                    dark:hover:bg-cyan-500
                "
            >
                Create Account

                <MdPersonAddAlt1
                    className="
                        text-xl transition-transform
                        duration-200
                        group-hover:translate-x-1
                    "
                />
            </button>

            {/* Login Link */}
            <div
                className="
                    border-t border-gray-200
                    pt-5 text-center
                    dark:border-gray-800
                "
            >
                <span className="text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?
                </span>

                <Link
                    to="/login"
                    className="
                        ml-1.5 text-sm font-bold
                        text-cyan-800
                        transition-colors
                        hover:text-cyan-600
                        dark:text-cyan-400
                        dark:hover:text-cyan-300
                    "
                >
                    Log In
                </Link>
            </div>
        </form>
    );
};

export default memo(SignUpForm);