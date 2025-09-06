import { cn } from "../../lib/utils";
import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <>
            <div className="relative flex flex-col h-[770px] w-full items-center justify-center  bg-white dark:bg-black">
                {/* Background grid */}
                <div
                    className={cn(
                        "absolute inset-0",
                        "[background-size:40px_40px]",
                        "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
                        "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
                    )}
                />

                {/* Radial gradient overlay */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>

                {/* Content */}
                <div className="relative z-20 flex flex-col items-center text-center px-4">
                    <span className="border border-blue-900 p-2 px-5 rounded-xl flex">
                        <motion.span
                            animate={{ rotate: [0, 20, -10, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="inline-block origin-bottom mr-3"
                        >
                            👋
                        </motion.span>
                        Hi, I'm currently open to work</span>
                    <h1 className="bg-gradient-to-b from-blue-900 to-blue-950 bg-clip-text py-2 text-4xl font-bold text-transparent sm:text-7xl">
                        Transforming Ideas into Modern, Scalable Applications
                    </h1>
                    <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                        I develop responsive web applications with clean, scalable code and modern technologies.
                    </p>
                </div>

                {/* Scroll Animation - Fixed at Bottom */}
                <div className="absolute bottom-0 flex justify-center w-full z-20">
                    <DotLottieReact
                        src="https://lottie.host/2dd986a0-77fd-451d-ad86-119943a864d4/5PaVVwY6o5.lottie"
                        loop
                        autoplay
                        className="w-[150px] h-[150px]"
                    />
                </div>
            </div>
        </>
    );
}
