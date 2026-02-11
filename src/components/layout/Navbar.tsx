"use client";
import React, { useState } from "react";
import Link from "next/link";
import { resumeData } from "@/data/resume";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-300 ${scrolled ? "bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent border-transparent"}`}
        >
            <div className={`text-xl font-bold transition-colors ${scrolled ? "text-white" : "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600"}`}>
                Akhilesh
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
                <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
                <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
                <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
                <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            </div>
            <div className="flex gap-4 items-center">
                <Link href={`mailto:${resumeData.contact.email}`} className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${scrolled ? "bg-white text-black hover:bg-gray-200" : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30"}`}>
                    Hire Me
                </Link>
            </div>
        </motion.nav>
    );
};
