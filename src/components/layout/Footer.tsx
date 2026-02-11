"use client";
import React from "react";
import { resumeData } from "@/data/resume";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="py-8 text-center text-gray-400 bg-black/20 backdrop-blur-md border-t border-white/5">
            <div className="flex justify-center gap-6 mb-4">
                <Link href={resumeData.contact.linkedin} target="_blank" className="hover:text-purple-400 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                    <Linkedin size={20} />
                </Link>
                <Link href={`mailto:${resumeData.contact.email}`} className="hover:text-purple-400 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                    <Mail size={20} />
                </Link>
                {resumeData.contact.instagram && (
                    <Link href={resumeData.contact.instagram} target="_blank" className="hover:text-pink-500 transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                        <Instagram size={20} />
                    </Link>
                )}
            </div>
            <p className="text-sm font-medium">
                Made by <span className="text-white font-bold">Akhilesh</span> 🚀
            </p>
        </footer>
    );
};
