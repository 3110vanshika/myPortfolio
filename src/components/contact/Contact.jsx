"use client";
import { motion } from "motion/react";
import { HeroHighlight, Highlight } from "./HeroHighlight";
import { GithubIcon, Instagram, Linkedin } from "lucide-react";

export default function Contact() {
    return (
        <div id="contact">
            <HeroHighlight>
            {/* Center Content */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: [20, -5, 0] }}
                transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
                className="text-xl mt-40 px-10  md:text-4xl lg:text-5xl font-bold text-neutral-700 dark:text-white max-w-4xl leading-relaxed lg:leading-snug text-center mx-auto"
            >
                Looking to{" "}
                <Highlight className="text-black dark:text-white">
                    create, collaborate, or just exchange ideas?
                </Highlight>{" "}
                I’m always open to conversations that spark innovation.
            </motion.h1>

            <div className="mt-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-lg">
                {/* Social Icons */}
                <div className="flex items-center gap-3">
                    <a href="" target="_blank" className=""><Instagram /></a>
                    <a href="https://www.linkedin.com/in/vanshikatomar/" target="_blank" className=""><Linkedin /></a>
                    <a href="https://github.com/" target="_blank" className=""> <GithubIcon /></a>
                </div>

                {/* Mail Text */}
                <div className="flex items-center gap-1 text-sm sm:text-base text-neutral-500">
                    <span>or mail to</span>
                    <span className="text-neutral-400 font-medium">
                        vanshikatomar3110@gmail.com
                    </span>
                </div>
            </div>

            {/* Footer Bottom */}
            <footer className="relative z-20 w-full text-center py-6 mt-auto text-sm text-neutral-500 dark:text-neutral-400">
                © 2024 - {new Date().getFullYear()} Vanshika Tomar. All rights reserved.
            </footer>
        </HeroHighlight>
        </div>
    );
}
