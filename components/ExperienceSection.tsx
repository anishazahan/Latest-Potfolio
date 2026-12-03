"use client";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export const ExperienceSection = () => {
  const experiences = [
    {
      company: "KuiperZ",
      role: "Associate Software Engineer",
      period: "Oct 2023 – Present",
      type: "Full Time — Remote",
      desc: "Building and maintaining a scalable ERP web application with React, Next.js, and TypeScript. Developed core modules for asset tracking, payroll, attendance, leave management, and reporting — including Google Maps integration, live location tracking, PDF/Excel exports, and analytics dashboards. Working closely with cross-functional teams in an agile setup.",
      tech: [
        "Next.js",
        "TypeScript",
        "Redux Toolkit",
        "RTK Query",
        "Google Maps",
        "Excel.js",
      ],
      current: true,
    },
    {
      company: "Amelia Soft",
      role: "MERN Stack Developer Intern",
      period: "April 2023 – Sept 2023",
      type: "Internship",
      desc: "Worked on a multivendor e-commerce platform — debugging complex state management issues, building reusable components, and refining the UI with Tailwind CSS.",
      tech: ["React", "Node.js", "Tailwind", "Git"],
      current: false,
    },
    {
      company: "Lyans Creative",
      role: "Frontend Developer Intern",
      period: "Nov 2022 – Jan 2023",
      type: "Internship",
      desc: "Built the frontend for a client-facing job portal, focusing on responsive design, clean code structure, and cross-browser compatibility.",
      tech: ["React.js", "Next.js", "Context API", "Sass"],
      current: false,
    },
  ];

  return (
    <section
      id="experience"
      className="py-10 sm:py-24 bg-[#0a0a0a] border-t border-white/5 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        {/* Sticky Header */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
          <span className="text-[#b19777] text-xs tracking-[0.5em] font-bold uppercase mb-4 block">
            Professional
          </span>
          <h2 className="text-5xl font-black tracking-tighter text-white mb-6">
            Career <br />
            Evolution.
          </h2>
          <p className="text-gray-500 text-sm max-w-[280px] leading-relaxed">
            Every role has shaped how I think about building software — from
            writing my first production component to architecting full ERP
            modules.
          </p>
        </div>

        {/* Experience Cards with Timeline */}
        <div className="lg:col-span-8 relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#b19777]/40 via-[#b19777]/20 to-transparent hidden lg:block" />

          <div className="flex flex-col gap-10 lg:gap-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-8 -translate-x-1/2 top-10 hidden lg:flex items-center justify-center">
                  <div
                    className={`w-3 h-3 rounded-full border-2 ${
                      exp.current
                        ? "bg-[#b19777] border-[#b19777] shadow-[0_0_12px_rgba(177,151,119,0.5)]"
                        : "bg-[#0a0a0a] border-[#b19777]/40 group-hover:border-[#b19777]"
                    } transition-all duration-500`}
                  />
                </div>

                <div className="lg:ml-16 bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-sm hover:bg-white/[0.04] hover:border-[#b19777]/20 transition-all duration-500">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#b19777] transition-colors">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="text-[8px] font-black tracking-widest uppercase px-2 py-1 bg-[#b19777]/15 text-[#b19777] border border-[#b19777]/30 rounded-sm">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <span className="font-bold tracking-widest uppercase text-[#b19777]">
                          {exp.company}
                        </span>
                        <span className="w-1 h-1 bg-white/20 rounded-full" />
                        <span className="text-gray-500">{exp.type}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-[#b19777]/10 px-4 py-2 rounded-sm border border-[#b19777]/20">
                      <Calendar size={14} className="text-[#b19777]" />
                      <span className="text-[10px] font-bold text-[#b19777] uppercase">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed mb-6 max-w-2xl">
                    {exp.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 bg-white/5 border border-white/10 rounded text-gray-400 hover:border-[#b19777]/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
