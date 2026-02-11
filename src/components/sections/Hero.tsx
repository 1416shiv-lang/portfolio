"use client";
import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { ArrowRight, Download, Mail, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 mb-10"
            >
                {/* Floating Profile Card */}
                <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/20 bg-secondary/50 backdrop-blur-sm group"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <img
                        src="/profile.jpg"
                        alt={resumeData.name}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-110"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center', 'text-6xl', 'font-bold', 'text-white');
                            e.currentTarget.parentElement!.innerText = resumeData.name.charAt(0);
                        }}
                    />
                </motion.div>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-8xl font-black mb-6 z-10 tracking-tighter cursor-default select-none relative"
            >
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-200 to-gray-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                    {resumeData.name}
                </span>
                {/* Shiny overlay effect */}
                <span className="absolute inset-0 bg-clip-text text-transparent bg-gradient-to-tr from-transparent via-white/50 to-transparent bg-[length:200%_100%] animate-shine pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300">
                    {resumeData.name}
                </span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl md:text-3xl text-blue-200/80 mb-10 max-w-2xl z-10 font-light tracking-wide"
            >
                {resumeData.title}
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-5 z-10 items-center"
            >
                <Link href={`mailto:${resumeData.contact.email}`} className="group relative px-8 py-4 rounded-full bg-white text-black font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 flex items-center gap-2 overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">Hire Me <Mail size={20} /></span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity" />
                </Link>

                <a href="https://drive.google.com/file/d/1bTS9k3pinFArYW1DOeK8YZBHKv6JnLNZ/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 text-white font-medium transition-all flex items-center justify-center gap-2 hover:border-blue-400/50 hover:text-blue-300">
                    Resume <Download size={18} />
                </a>

                <div className="flex gap-4 sm:ml-4 border-l border-white/10 pl-6 h-12 items-center">
                    <Link href={resumeData.contact.linkedin} target="_blank" className="text-gray-400 hover:text-blue-400 transition-all hover:scale-110">
                        <Linkedin size={24} />
                    </Link>
                    {resumeData.contact.instagram && (
                        <Link href={resumeData.contact.instagram} target="_blank" className="text-gray-400 hover:text-pink-500 transition-all hover:scale-110">
                            <Instagram size={24} />
                        </Link>
                    )}
                </div>
            </motion.div>
        </section>
    );
};
