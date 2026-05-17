import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Smartphone, Bot, Palette, Database, Globe2, Mail, Github, Sparkles, BriefcaseBusiness, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Zynkro",
    type: "Flutter Dating App",
    description:
      "A modern single-parent dating app with Firebase login, profile setup, swipe cards, messaging, video-call planning, premium features, and a polished mobile-first UI.",
    stack: ["Flutter", "Firebase", "Firestore", "Agora", "In-App Purchases"],
  },
  {
    title: "Vision Wizard",
    type: "Coloring Book App",
    description:
      "A premium digital coloring app with book categories, free and premium pages, coloring tools, save-to-gallery features, and Play Store monetization planning.",
    stack: ["Flutter", "SharedPreferences", "In-App Purchases", "Android", "Digital Art"],
  },
  {
    title: "V-Stack by Digiscope",
    type: "AI Builder Platform",
    description:
      "An AI command center for ads, anime clips, automation, prompt systems, API vaults, analytics dashboards, and media generation workflows.",
    stack: ["React", "Node.js", "Express", "OpenAI", "ElevenLabs", "Kling"],
  },
  {
    title: "RepairScope",
    type: "AI Property Inspection App",
    description:
      "A property inspection platform that analyzes room photos, flags repairs, estimates costs, stores inspections, and generates professional PDF reports.",
    stack: ["Flutter", "Firebase", "Node.js", "AI Vision", "PDF Reports"],
  },
  {
    title: "TriLink",
    type: "Digital Business Card App",
    description:
      "A digital business card app with profile editing, QR codes, card sharing, saved contacts, Firebase authentication, and premium animated UI design.",
    stack: ["Flutter", "Firebase", "QR", "Mobile Scanner", "Cloud Storage"],
  },
];

const skills = [
  { icon: Smartphone, title: "Mobile App Development", text: "Flutter apps for Android with Firebase, authentication, payments, profiles, and polished UI." },
  { icon: Bot, title: "AI Automation", text: "AI workflows, prompt systems, content generation tools, ad generators, and media pipelines." },
  { icon: Code2, title: "Frontend Development", text: "Modern React/Vite dashboards, landing pages, SaaS-style interfaces, and responsive layouts." },
  { icon: Database, title: "Backend + Firebase", text: "Node/Express APIs, Firestore, Firebase Storage, authentication, cloud sync, and app data systems." },
  { icon: Palette, title: "UI/UX Design", text: "Premium black-and-gold branding, glassmorphism, app polish, animations, and mobile-first layouts." },
  { icon: Globe2, title: "Launch Support", text: "Play Store preparation, app assets, release notes, testing setup, and product strategy." },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,199,87,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_35%)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <header className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-yellow-300 to-yellow-700 flex items-center justify-center shadow-lg shadow-yellow-500/20">
              <Sparkles className="h-6 w-6 text-black" />
            </div>
            <div>
              <p className="font-bold text-lg tracking-wide">Joseph Fullmore</p>
              <p className="text-xs text-zinc-400">Digiscope LLC • Wizard Builds</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm text-zinc-300">
            <a href="#projects" className="hover:text-yellow-300">Projects</a>
            <a href="#skills" className="hover:text-yellow-300">Skills</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </div>
        </header>

        <section className="grid lg:grid-cols-2 gap-12 items-center mb-28">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-200 mb-6">
              <Zap className="h-4 w-4" /> Remote-ready developer • AI builder • App creator
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              I build apps, AI tools, and digital systems that feel premium.
            </h1>
            <p className="text-lg text-zinc-300 leading-8 mb-8 max-w-xl">
              I’m Joseph Fullmore, founder of Digiscope LLC. I create mobile apps, AI-powered platforms, automation tools, and polished user experiences built for real businesses, creators, and everyday users.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-yellow-400 text-black hover:bg-yellow-300 rounded-2xl px-6 py-6 text-base font-bold">
                View My Work <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" className="border-zinc-700 text-white hover:bg-white/10 rounded-2xl px-6 py-6 text-base">
                Contact Me
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <Card className="bg-white/7 border-white/10 rounded-[2rem] shadow-2xl shadow-yellow-500/10 backdrop-blur-xl">
              <CardContent className="p-8">
                <div className="rounded-[1.5rem] bg-black/50 border border-white/10 p-6 mb-6">
                  <p className="text-zinc-400 text-sm mb-2">Current Focus</p>
                  <h2 className="text-2xl font-bold mb-3">Building real products under Digiscope</h2>
                  <p className="text-zinc-300 leading-7">
                    Dating apps, AI dashboards, coloring apps, property inspection tools, business card systems, video generators, and automation platforms.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-yellow-400/10 border border-yellow-400/20 p-5">
                    <p className="text-4xl font-black text-yellow-300">5+</p>
                    <p className="text-sm text-zinc-300">Major App Projects</p>
                  </div>
                  <div className="rounded-2xl bg-blue-400/10 border border-blue-400/20 p-5">
                    <p className="text-4xl font-black text-blue-300">AI</p>
                    <p className="text-sm text-zinc-300">Automation + Media</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                    <p className="text-4xl font-black">UI</p>
                    <p className="text-sm text-zinc-300">Premium Design</p>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
                    <p className="text-4xl font-black">API</p>
                    <p className="text-sm text-zinc-300">Backend Systems</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <section id="projects" className="mb-28">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-yellow-300 font-semibold mb-2">Featured Projects</p>
              <h2 className="text-4xl md:text-5xl font-black">Apps and systems I’m building</h2>
            </div>
            <BriefcaseBusiness className="hidden md:block h-12 w-12 text-yellow-300" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Card className="h-full bg-white/[0.06] border-white/10 rounded-3xl hover:bg-white/[0.09] transition overflow-hidden">
                  <CardContent className="p-7">
                    <p className="text-sm text-yellow-300 font-semibold mb-2">{project.type}</p>
                    <h3 className="text-2xl font-black mb-3">{project.title}</h3>
                    <p className="text-zinc-300 leading-7 mb-5">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span key={item} className="text-xs rounded-full bg-black/40 border border-white/10 px-3 py-2 text-zinc-300">
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="skills" className="mb-28">
          <p className="text-yellow-300 font-semibold mb-2">What I Can Do</p>
          <h2 className="text-4xl md:text-5xl font-black mb-10">Remote-work-ready skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <Card key={skill.title} className="bg-white/[0.06] border-white/10 rounded-3xl">
                  <CardContent className="p-7">
                    <div className="h-12 w-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center mb-5">
                      <Icon className="h-6 w-6 text-yellow-300" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
                    <p className="text-zinc-300 leading-7">{skill.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="contact" className="mb-10">
          <Card className="bg-gradient-to-br from-yellow-400/20 to-white/5 border-yellow-400/20 rounded-[2rem] overflow-hidden">
            <CardContent className="p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div>
                <p className="text-yellow-200 font-semibold mb-2">Let’s Work</p>
                <h2 className="text-4xl font-black mb-4">Available for remote app, AI, and automation work.</h2>
                <p className="text-zinc-300 max-w-2xl leading-7">
                  I can help with Flutter apps, Firebase setup, AI tools, automation workflows, React dashboards, backend APIs, UI upgrades, and launch support.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-white text-black hover:bg-zinc-200 rounded-2xl px-6 py-6 font-bold">
                  <Mail className="mr-2 h-5 w-5" /> Email Me
                </Button>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-2xl px-6 py-6">
                  <Github className="mr-2 h-5 w-5" /> GitHub
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <footer className="py-8 text-center text-sm text-zinc-500">
          © 2026 Joseph Fullmore • Digiscope LLC • Built by Wizard
        </footer>
      </div>
    </div>
  );
}
