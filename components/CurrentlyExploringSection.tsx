"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  LuBot,
  LuBrainCircuit,
  LuBuilding,
  LuCode,
  LuContainer,
  LuDatabase,
  LuFileCode,
  LuGlobe,
  LuKey,
  LuLayers,
  LuLink,
  LuMessageSquare,
  LuNetwork,
  LuScale,
  LuServer,
  LuShield,
  LuWrench,
} from "react-icons/lu";
import {
  SiDocker,
  SiExpress,
  SiGithub,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiTypescript,
} from "react-icons/si";
import { TbBrandAws, TbTestPipe } from "react-icons/tb";

const CurrentlyExploringSection = () => {
  const learningCategories = [
    {
      title: "Full-Stack Development",
      topics: [
        { name: "TypeScript", icon: <SiTypescript /> },
        { name: "Next.js", icon: <SiNextdotjs /> },
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "Nest.js", icon: <SiNestjs /> },
        { name: "OOP", icon: <LuLayers /> },
        { name: "Auth", icon: <LuKey /> },
        { name: "RBAC", icon: <LuShield /> },
      ],
    },
    {
      title: "Database Management",
      topics: [
        { name: "SQL", icon: <LuDatabase /> },
        { name: "PostgreSQL", icon: <SiPostgresql /> },
        { name: "Drizzle ORM", icon: <LuWrench /> },
        { name: "Redis", icon: <SiRedis /> },
        { name: "Vector Database", icon: <LuDatabase /> },
      ],
    },
    {
      title: "Software Engineering",
      topics: [
        { name: "Multi-tenant Architecture", icon: <LuBuilding /> },
        { name: "Database Design", icon: <LuDatabase /> },
        { name: "SaaS Development", icon: <LuGlobe /> },
        { name: "Clean Code", icon: <LuFileCode /> },
        { name: "Industry Best Practices", icon: <LuScale /> },
        { name: "System Design", icon: <LuNetwork /> },
        { name: "Testing", icon: <TbTestPipe /> },
        { name: "Scalability", icon: <LuCode /> },
      ],
    },
    {
      title: "AI Engineering",
      topics: [
        { name: "LLM", icon: <LuBrainCircuit /> },
        { name: "RAG", icon: <LuBot /> },
        { name: "LangChain", icon: <LuLink /> },
        { name: "Multi-Agent Systems", icon: <LuBot /> },
        { name: "Prompt Engineering", icon: <LuMessageSquare /> },
        { name: "Tool Calling", icon: <LuWrench /> },
        { name: "AI Guardrails", icon: <LuShield /> },
        { name: "Embeddings", icon: <LuBrainCircuit /> },
      ],
    },
    {
      title: "Production & Deployment",
      topics: [
        { name: "Docker", icon: <SiDocker /> },
        { name: "Multi-Container App", icon: <LuContainer /> },
        { name: "NGINX", icon: <LuServer /> },
        { name: "AWS", icon: <TbBrandAws /> },
        { name: "GitHub Actions", icon: <SiGithub /> },
        { name: "CI/CD", icon: <LuContainer /> },
        { name: "VPS", icon: <LuServer /> },
      ],
    },
  ];

  return (
    <section className="py-10 sm:py-24 bg-[#0a0a0a] text-white px-4 sm:px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1px] bg-[#b19777]" />
              <span className="text-[#b19777] text-[10px] tracking-[0.5em] font-bold uppercase">
                Growth Mindset
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">
              Currently{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b19777] to-white italic">
                Exploring.
              </span>
            </h3>
          </div>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
            Enrolled in{" "}
            <span className="text-white font-semibold">
              Next Level Web Development
            </span>{" "}
            going deep into Full-Stack, AI, and cloud engineering.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {/* Row 1: Journey Image + Full-Stack (featured) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 relative rounded-sm overflow-hidden border border-white/10 group min-h-[280px]"
          >
            <Image
              src="/learning-journey.png"
              alt="Advanced Software Development Journey"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[9px] font-bold text-white/70 tracking-widest uppercase">
                  In Progress | Batch 8
                </span>
              </div>
              <h4 className="text-lg font-black text-white tracking-tight leading-tight">
                Next Level Software Development with <br />
                <span className="text-[#b19777]">AI Engineering</span>
              </h4>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="md:col-span-8 relative overflow-hidden rounded-sm border border-[#b19777]/20 bg-gradient-to-br from-[#b19777]/8 via-[#0a0a0a] to-[#0a0a0a] p-6 sm:p-8 group"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[#b19777]" />
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#b19777]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <h4 className="text-sm font-black tracking-[0.15em] uppercase text-[#b19777]">
                  Full-Stack Development
                </h4>
                <span className="text-[10px] text-[#b19777]/60 font-bold tracking-wider">
                  {learningCategories[0].topics.length} TOPICS
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {learningCategories[0].topics.map((topic) => (
                  <span
                    key={topic.name}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#b19777]/10 border border-[#b19777]/20 rounded-sm text-[11px] font-semibold text-white/90 hover:bg-[#b19777]/20 hover:border-[#b19777]/40 transition-all duration-300"
                  >
                    <span className="text-[#b19777]">{topic.icon}</span>
                    {topic.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Row 2: Database (compact) + Software Engineering (wide) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 relative overflow-hidden rounded-sm border border-white/5 bg-[#111] p-6 sm:p-8 group hover:border-emerald-500/20 transition-all duration-500"
          >
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <LuDatabase className="text-emerald-500/60" size={14} />
            </div>
            <h4 className="text-xs font-black tracking-[0.15em] uppercase text-emerald-400/80 mb-5">
              Database Management
            </h4>
            <div className="flex flex-wrap gap-2">
              {learningCategories[1].topics.map((topic) => (
                <span
                  key={topic.name}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-500/5 border border-emerald-500/10 rounded-sm text-[11px] font-medium text-gray-300 hover:border-emerald-500/30 hover:text-emerald-400 transition-all duration-300"
                >
                  <span className="text-emerald-500/60">{topic.icon}</span>
                  {topic.name}
                </span>
              ))}
            </div>
            <div className="absolute -bottom-6 -right-6 text-emerald-500/[0.04] font-black text-8xl select-none pointer-events-none">
              DB
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="md:col-span-7 relative overflow-hidden rounded-sm border border-white/5 bg-white/[0.02] p-6 sm:p-8 group hover:border-sky-500/20 transition-all duration-500"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-[2px] bg-sky-500/60" />
              <h4 className="text-xs font-black tracking-[0.15em] uppercase text-sky-400/80">
                Software Engineering
              </h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {learningCategories[2].topics.map((topic) => (
                <div
                  key={topic.name}
                  className="flex items-center gap-2 px-3 py-2.5 bg-sky-500/[0.03] border border-sky-500/8 rounded-sm hover:border-sky-500/25 transition-all duration-300 group/item"
                >
                  <span className="text-sky-500/50 group-hover/item:text-sky-400 transition-colors text-sm shrink-0">
                    {topic.icon}
                  </span>
                  <span className="text-[10px] font-semibold text-gray-400 group-hover/item:text-white transition-colors truncate">
                    {topic.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Row 3: AI Engineering (featured wide) + Production (compact) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-7 relative overflow-hidden rounded-sm border border-violet-500/15 bg-gradient-to-br from-violet-500/[0.06] to-transparent p-6 sm:p-8 group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <LuBrainCircuit className="text-violet-400" size={20} />
                <h4 className="text-xs font-black tracking-[0.15em] uppercase text-violet-400/90">
                  AI Engineering
                </h4>
              </div>
              <p className="text-[10px] text-gray-500 mb-5 tracking-wide">
                LLMs, RAG pipelines, agents, and production AI systems
              </p>
              <div className="flex flex-wrap gap-2">
                {learningCategories[3].topics.map((topic) => (
                  <span
                    key={topic.name}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-violet-500/8 border border-violet-500/15 rounded-sm text-[11px] font-medium text-gray-300 hover:border-violet-400/40 hover:text-violet-300 hover:bg-violet-500/15 transition-all duration-300"
                  >
                    <span className="text-violet-400/70">{topic.icon}</span>
                    {topic.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="md:col-span-5 relative overflow-hidden rounded-sm border border-white/5 bg-[#111] p-6 sm:p-8 group hover:border-orange-500/20 transition-all duration-500"
          >
            <div className="flex items-center justify-between mb-5">
              <h4 className="text-xs font-black tracking-[0.15em] uppercase text-orange-400/80">
                Production & Deploy
              </h4>
              <LuServer
                className="text-orange-500/40 group-hover:text-orange-500/70 transition-colors"
                size={16}
              />
            </div>
            <div className="space-y-2">
              {learningCategories[4].topics.map((topic) => (
                <div
                  key={topic.name}
                  className="flex items-center gap-3 px-3 py-2 rounded-sm hover:bg-orange-500/5 transition-all duration-300 group/item"
                >
                  <span className="text-orange-500/40 group-hover/item:text-orange-400 transition-colors text-sm">
                    {topic.icon}
                  </span>
                  <span className="text-[11px] font-medium text-gray-400 group-hover/item:text-white transition-colors flex-1">
                    {topic.name}
                  </span>
                  <div className="w-1 h-1 rounded-full bg-orange-500/20 group-hover/item:bg-orange-500/60 transition-colors" />
                </div>
              ))}
            </div>
            <div className="absolute -bottom-4 -right-2 text-orange-500/[0.04] font-black text-7xl select-none pointer-events-none">
              {learningCategories[4].topics.length}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CurrentlyExploringSection;
