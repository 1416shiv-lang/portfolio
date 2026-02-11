"use client";
import React from "react";
import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";
import { Github, ExternalLink } from "lucide-react";

export const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600"
            >
                Featured Projects
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumeData.projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10 flex flex-col"
                    >
                        <div className="mb-4">
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">{project.name}</h3>
                            {project.subtitle && <p className="text-sm text-purple-300">{project.subtitle}</p>}
                        </div>

                        <div className="mb-6 flex-grow">
                            <ul className="space-y-2 mb-4">
                                {project.points.slice(0, 3).map((point, idx) => (
                                    <li key={idx} className="text-sm text-gray-400 line-clamp-2">• {point}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-auto">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.split(',').slice(0, 3).map((tech, idx) => (
                                    <span key={idx} className="px-2 py-1 text-xs rounded-md bg-purple-500/20 text-purple-200 border border-purple-500/30">
                                        {tech.trim()}
                                    </span>
                                ))}
                                {project.tech.split(',').length > 3 && (
                                    <span className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400 border border-white/10">
                                        +{project.tech.split(',').length - 3}
                                    </span>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <button className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                                    <Github size={16} /> Code
                                </button>
                                <button className="flex-1 py-2 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 text-purple-200 text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                                    <ExternalLink size={16} /> Demo
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
