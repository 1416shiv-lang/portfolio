"use client";
import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Award, Users } from "lucide-react";

export const Leadership = () => {
    return (
        <section id="leadership" className="py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
            >
                Leadership & Extracurriculars
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {resumeData.leadership.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors"
                    >
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-300">
                                <Users size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">{item.role}</h3>
                                <p className="text-purple-300 text-sm mb-1">{item.org}</p>
                                <p className="text-gray-500 text-xs mb-3">{item.date}</p>
                                <ul className="text-sm text-gray-400 space-y-1">
                                    {item.points.map((pt, idx) => (
                                        <li key={idx} className="line-clamp-2">• {pt}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
