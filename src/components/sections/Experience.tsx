"use client";
import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Calendar, MapPin, Briefcase } from "lucide-react";

export const Experience = () => {
    return (
        <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
            >
                Experience
            </motion.h2>

            <div className="space-y-12">
                {resumeData.experience.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                    >
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:border-purple-500/50 transition-colors group">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{exp.role}</h3>
                                    <div className="flex items-center gap-2 text-purple-300 font-medium">
                                        <Briefcase size={16} />
                                        <span>{exp.company}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col md:items-end text-sm text-gray-400 mt-2 md:mt-0">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        <span>{exp.date}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin size={14} />
                                        <span>{exp.location}</span>
                                    </div>
                                </div>
                            </div>

                            <ul className="list-disc list-inside space-y-2 text-gray-300 marker:text-purple-500">
                                {exp.points.map((point, idx) => (
                                    <li key={idx} className="text-sm md:text-base">{point}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
