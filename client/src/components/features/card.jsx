
import { memo } from "react";
import { BiRightArrowAlt } from "react-icons/bi";

const Card = ({ icon: Icon, title, description, index = 0 }) => {
    return (
        <article
            className="
                feature-card group relative
                flex h-full flex-col
                overflow-hidden rounded-2xl
                border border-gray-200
                bg-white p-6
                shadow-sm
                transition-all duration-300
                hover:-translate-y-2
                hover:border-cyan-300
                hover:shadow-xl hover:shadow-cyan-900/5
                dark:border-gray-700/80
                dark:bg-gray-800/80
                dark:hover:border-cyan-400/40
                dark:hover:shadow-cyan-950/30
                sm:p-7
            "
        >
            {/* HOVER BACKGROUND */}
            <div className="
                pointer-events-none absolute -right-12 -top-12
                h-32 w-32 rounded-full
                bg-cyan-400/0 blur-3xl
                transition-all duration-500
                group-hover:bg-cyan-400/15
            " />

            {/* CARD CONTENT */}
            <div className="relative flex flex-1 flex-col">

                {/* ICON */}
                <div className="
                    mb-6 flex h-16 w-16
                    items-center justify-center
                    rounded-2xl
                    border border-cyan-100
                    bg-gradient-to-br from-cyan-50 to-blue-50
                    text-cyan-700
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:rotate-3
                    dark:border-cyan-400/10
                    dark:from-cyan-400/10
                    dark:to-blue-400/10
                    dark:text-cyan-300
                ">
                    <Icon className="h-9 w-9" />
                </div>

                {/* TITLE */}
                <h3 className="
                    text-lg font-bold tracking-tight
                    text-gray-900
                    transition-colors duration-300
                    group-hover:text-cyan-700
                    dark:text-gray-100
                    dark:group-hover:text-cyan-300
                    sm:text-xl
                ">
                    {title}
                </h3>

                {/* DESCRIPTION */}
                <p className="
                    mt-3 flex-1
                    text-sm leading-7
                    text-gray-600
                    dark:text-gray-400
                ">
                    {description}
                </p>

                {/* BOTTOM INDICATOR */}
                <div className="
                    mt-6 flex items-center
                    justify-between
                    border-t border-gray-100 pt-4
                    dark:border-gray-700
                ">
                    <span className="
                        text-xs font-semibold
                        tracking-wide text-gray-400
                        dark:text-gray-500
                    ">
                        FEATURE {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="
                        flex h-8 w-8 items-center justify-center
                        rounded-full
                        bg-gray-100 text-gray-500
                        transition-all duration-300
                        group-hover:bg-cyan-500
                        group-hover:text-white
                        dark:bg-gray-700
                        dark:text-gray-300
                        dark:group-hover:bg-cyan-500
                    ">
                        <BiRightArrowAlt className="text-xl" />
                    </span>
                </div>

            </div>
        </article>
    );
};

export default memo(Card);