import { memo, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BiLogIn } from "react-icons/bi";

import { showAlert } from "../../store/slices/alert_slice";
import { login } from "../../store/slices/user_slice";
import { dangerAlert } from "../../utils";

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

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});

    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const normalizedEmail = email.trim();

        if (!normalizedEmail) {
            newErrors.email = "Email is required.";
        } else if (!emailRegex.test(normalizedEmail)) {
            newErrors.email = "Email is invalid.";
        }

        if (!password) {
            newErrors.password = "Password is required.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const userData = {
                email: email.trim(),
                password,
            };

            dispatch(login(userData, navigate, location));
        } else {
            dispatch(
                showAlert(
                    dangerAlert(
                        "Please check all fields are correctly filled."
                    )
                )
            );
        }
    };

    return (
        <form onSubmit={handleLogin} className="space-y-6" noValidate>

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
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors((prev) => ({
                            ...prev,
                            email: "",
                        }));
                    }}
                    autoComplete="email"
                    required
                    minLength={5}
                    maxLength={30}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                        errors.email ? "login-email-error" : undefined
                    }
                />

                {errors.email && (
                    <p
                        id="login-email-error"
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

                <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    className={inputStyles}
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setErrors((prev) => ({
                            ...prev,
                            password: "",
                        }));
                    }}
                    autoComplete="current-password"
                    required
                    minLength={5}
                    maxLength={12}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                        errors.password ? "login-password-error" : undefined
                    }
                />

                {errors.password && (
                    <p
                        id="login-password-error"
                        role="alert"
                        className="mt-2 text-xs font-medium text-red-500"
                    >
                        {errors.password}
                    </p>
                )}
            </div>

            {/* Login Button */}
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
                Login

                <BiLogIn
                    className="
                        text-lg transition-transform
                        duration-200
                        group-hover:translate-x-1
                    "
                />
            </button>

            {/* Signup Link */}
            <div
                className="
                    border-t border-gray-200
                    pt-5 text-center
                    dark:border-gray-800
                "
            >
                <span className="
                    text-sm text-gray-600
                    dark:text-gray-400
                ">
                    Don't have an account?
                </span>

                <Link
                    to="/signup"
                    className="
                        ml-1.5 text-sm font-bold
                        text-cyan-800
                        transition-colors
                        hover:text-cyan-600
                        dark:text-cyan-400
                        dark:hover:text-cyan-300
                    "
                >
                    Sign Up
                </Link>
            </div>
        </form>
    );
};

export default memo(LoginForm);