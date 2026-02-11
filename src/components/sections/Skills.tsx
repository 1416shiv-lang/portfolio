"use client";
import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Cpu, Database, Globe, Layers, Wrench } from "lucide-react";

export const Skills = () => {
    const categories = [
        { title: "Languages", icon: <Globe size={20} />, skills: resumeData.skills.languages },
        { title: "Frameworks & Libs", icon: <Layers size={20} />, skills: resumeData.skills.frameworks },
        { title: "AI & Emerging Tech", icon: <Cpu size={20} />, skills: resumeData.skills.ai },
        { title: "Databases", icon: <Database size={20} />, skills: resumeData.skills.databases },
        { title: "Tools & Platforms", icon: <Wrench size={20} />, skills: resumeData.skills.tools },
    ];

    return (
        <section id="skills" className="py-20 px-4 max-w-5xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
            >
                Technical Skills
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((cat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:border-purple-500/30 transition-colors"
                    >
                        <div className="flex items-center gap-3 mb-4 text-purple-300">
                            {cat.icon}
                            <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((skill, idx) => (
                                <span key={idx} className="px-3 py-1 bg-purple-900/40 text-purple-100 text-sm rounded-full border border-purple-500/20 hover:bg-purple-800/60 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
