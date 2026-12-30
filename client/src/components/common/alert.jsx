import { memo, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    AiOutlineClose,
    AiOutlineCheckCircle,
    AiOutlineWarning,
} from "react-icons/ai";

import { MdErrorOutline } from "react-icons/md";

import { hideAlert } from "../../store/slices/alert_slice";
import { makeSelectAlertState } from "../../store/selectors";

const alertConfig = {
    success: {
        icon: AiOutlineCheckCircle,
        title: "Success",
        styles: `
            border-green-200 bg-green-50 text-green-800
            dark:border-green-500/20 dark:bg-green-950/90
            dark:text-green-300
        `,
        iconStyles: "text-green-600 dark:text-green-400",
        progress: "bg-green-500",
    },

    danger: {
        icon: MdErrorOutline,
        title: "Something went wrong",
        styles: `
            border-red-200 bg-red-50 text-red-800
            dark:border-red-500/20 dark:bg-red-950/90
            dark:text-red-300
        `,
        iconStyles: "text-red-600 dark:text-red-400",
        progress: "bg-red-500",
    },

    warning: {
        icon: AiOutlineWarning,
        title: "Attention",
        styles: `
            border-yellow-200 bg-yellow-50 text-yellow-800
            dark:border-yellow-500/20 dark:bg-yellow-950/90
            dark:text-yellow-300
        `,
        iconStyles: "text-yellow-600 dark:text-yellow-400",
        progress: "bg-yellow-500",
    },
};

const Alert = () => {
    const dispatch = useDispatch();

    const { message, type, show } = useSelector(
        makeSelectAlertState
    );

    const handleClose = useCallback(() => {
        dispatch(hideAlert());
    }, [dispatch]);

    useEffect(() => {
        if (!show) return;

        const timeout = setTimeout(() => {
            dispatch(hideAlert());
        }, 3000);

        return () => clearTimeout(timeout);
    }, [dispatch, show, message, type]);

    if (!show) return null;

    const config = alertConfig[type] || alertConfig.warning;
    const Icon = config.icon;

    return (
        <div
            role={type === "danger" ? "alert" : "status"}
            aria-live={type === "danger" ? "assertive" : "polite"}
            className={`
                fixed right-3 top-4 z-[9999]
                w-[calc(100%-1.5rem)]
                max-w-md
                overflow-hidden
                rounded-2xl border
                shadow-xl shadow-gray-900/10
                backdrop-blur-xl
                animate-toast-in
                sm:right-5 sm:top-5
                ${config.styles}
            `}
        >
            {/* Notification Content */}
            <div className="flex items-start gap-3 p-4 sm:p-5">

                {/* Icon */}
                <div
                    className={`
                        flex h-10 w-10 shrink-0
                        items-center justify-center
                        rounded-xl bg-white/70
                        dark:bg-white/5
                        ${config.iconStyles}
                    `}
                >
                    <Icon className="text-2xl" />
                </div>

                {/* Message */}
                <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="text-sm font-bold">
                        {config.title}
                    </h3>

                    <p className="
                        mt-1 break-words
                        text-sm leading-5
                        opacity-90
                    ">
                        {message}
                    </p>
                </div>

                {/* Close Button */}
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close notification"
                    className="
                        shrink-0 rounded-lg p-1.5
                        opacity-60 transition-all
                        hover:bg-black/5 hover:opacity-100
                        focus:outline-none
                        focus:ring-2 focus:ring-current/30
                        dark:hover:bg-white/10
                    "
                >
                    <AiOutlineClose className="text-lg" />
                </button>
            </div>

            {/* Auto-dismiss Progress */}
            <div className="
                h-1 w-full
                bg-black/5
                dark:bg-white/5
            ">
                <div
                    className={`
                        h-full w-full origin-left
                        animate-toast-progress
                        ${config.progress}
                    `}
                />
            </div>

            {/* Animations */}
            <style>
                {`
                    @keyframes toastSlideIn {
                        from {
                            opacity: 0;
                            transform: translate3d(20px, -8px, 0);
                        }
                        to {
                            opacity: 1;
                            transform: translate3d(0, 0, 0);
                        }
                    }

                    @keyframes toastProgress {
                        from {
                            transform: scaleX(1);
                        }
                        to {
                            transform: scaleX(0);
                        }
                    }

                    .animate-toast-in {
                        animation: toastSlideIn 0.3s ease-out both;
                    }

                    .animate-toast-progress {
                        animation: toastProgress 3s linear forwards;
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .animate-toast-in,
                        .animate-toast-progress {
                            animation: none;
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default memo(Alert);