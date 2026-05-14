/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Briefcase, 
  Bot, 
  Layout, 
  MessageSquare, 
  BarChart, 
  Search, 
  CheckCircle2, 
  Download, 
  ExternalLink,
  ChevronRight,
  Mail,
  Zap,
  DraftingCompass,
  Trophy
} from "lucide-react";
import Particles from "./components/Particles";

export default function App() {
  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Learning", href: "#learning" },
  ];

  const skills = [
    { name: "项目管理", icon: <Briefcase className="w-6 h-6" />, category: "Core" },
    { name: "AI工具", icon: <Bot className="w-6 h-6" />, category: "Core" },
    { name: "产品设计", icon: <DraftingCompass className="w-6 h-6" />, category: "Core" },
    { name: "Axure", icon: <Layout className="w-6 h-6" />, category: "Core" },
    { name: "沟通协调", icon: <MessageSquare className="w-6 h-6" />, category: "Core" },
    { name: "数据分析", icon: <BarChart className="w-6 h-6" />, category: "Core" },
    { name: "需求分析", icon: <Search className="w-6 h-6" />, category: "Core" },
    { name: "结果导向", icon: <Trophy className="w-6 h-6" />, category: "Core" },
  ];

  const projects = [
    {
      type: "一体化建设",
      title: "检验检测综合管理平台",
      description: "跨领域学习计量以及食药的检测管理流程，了解国家政策规范以及要求。优化申报以及质检流程，实现办公行政与业务检测的综合管理。",
      id: "project-1",
      image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=800"
    },
    {
      type: "项目管理",
      title: "安全生产项目管理系统",
      description: "聚焦于建设安全生产领域。针对于工程项目的人员、物料、生产、监理、风险等实现集成式建设。",
      id: "project-2",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-[#161617]/80 backdrop-blur-md border-b border-white/5">
        <nav className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6 md:px-12">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white/80 hover:text-white transition-colors text-sm font-medium hidden md:block"
              >
                {link.name}
              </a>
            ))}
          </div>
          <button className="bg-[#0071e3] text-white px-5 py-1.5 rounded-full text-sm font-medium hover:bg-[#0077ed] transition-colors">
            Connect
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 bg-[#000000]">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <Particles
            particleColors={["#ffffff"]}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover
            alphaParticles={false}
            disableRotation={false}
            pixelRatio={1}
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-[#f5f5f7]">
                陈秋茹
              </h1>
              <p className="text-xl md:text-2xl text-[#a1a1a6] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0071e3] rounded-full" />
                项目经理 | Software Project Manager
              </p>
            </div>
            <p className="text-lg md:text-xl text-[#f5f5f7]/70 max-w-md">
              探索个人发展新可能
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-[#0071e3] text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-[#0077ed] transition-shadow shadow-lg shadow-blue-500/20 active:scale-95">
                查看项目 <ExternalLink className="w-4 h-4" />
              </button>
              <button className="border border-[#424245] text-[#f5f5f7] px-8 py-3 rounded-full font-medium hover:bg-white/5 transition-colors active:scale-95 flex items-center gap-2">
                下载简历 <Download className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 w-full max-w-[600px]"
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/30 to-indigo-600/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition duration-1000"></div>
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800" 
                alt="Abstract 3D Graphics" 
                className="relative rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover border border-white/10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="section-padding bg-[#000000] overflow-hidden">
        <motion.div 
          className="max-w-7xl mx-auto"
          {...fadeIn}
        >
          <div className="flex flex-col items-start mb-12">
             <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f7] flex items-baseline gap-4">
               关于我 <span className="text-[#a1a1a6] font-normal text-2xl md:text-3xl">| About Me</span>
             </h2>
             <div className="w-20 h-1 bg-[#0071e3] mt-2 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-[#0071e3]">自我介绍</h3>
              <p className="text-lg leading-relaxed text-[#a1a1a6]">
                中共党员，成都师范学院贸易经济体本科，3年+科技公司项目管理与市场运营经验。独立主导4个项目落地，累计签约约108W，协调参与项目18个，促进项目验收10个，擅长需求分析、项目全周期运营、跨部门协调与客户对接，熟练 Axure、墨刀、Office 及 AI 工具，结果导向、执行力强。
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex gap-4">
                <div className="mt-1.5 flex flex-col items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                  <div className="w-px flex-1 bg-[#424245]" />
                </div>
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#a1a1a6] tracking-wider uppercase">职业经历</span>
                  <h4 className="text-xl font-bold text-[#f5f5f7]">软件项目管理 | Software PM</h4>
                  <p className="text-[#a1a1a6]">需求分析、项目协调、文档归结、沟通协调、验收回款</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1.5 flex flex-col items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                </div>
                <div className="space-y-6">
                  <span className="text-xs font-semibold text-[#a1a1a6] tracking-wider uppercase">个人亮点</span>
                  <h4 className="text-xl font-bold text-[#f5f5f7]">技能能力</h4>
                  <ul className="space-y-3">
                    {[
                      "3年 + 项目 / 市场运营经验",
                      "精通需求分析 + 项目全流程生命周期管理",
                      "熟练 Axure / 墨刀 / PS / 剪映",
                      "英语 CET-6 | 中共党员"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-[#f5f5f7]">
                        <CheckCircle2 className="w-5 h-5 text-green-400" />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Core Skills Section */}
      <section id="skills" className="section-padding bg-[#161617]">
        <motion.div 
          className="max-w-7xl mx-auto text-center"
          {...fadeIn}
        >
          <div className="flex flex-col items-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f7] flex items-baseline gap-4">
               核心技能 <span className="text-[#a1a1a6] font-normal text-2xl md:text-3xl">| Core Skills</span>
             </h2>
             <div className="w-16 h-1.5 bg-[#0071e3] mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {skills.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5, backgroundColor: "#1c1c1e" }}
                className="bg-[#000000] p-8 rounded-3xl flex flex-col items-center gap-4 shadow-sm border border-white/5 hover:border-[#0071e3]/30 transition-all duration-300"
              >
                <div className="text-[#0071e3] bg-blue-500/10 p-4 rounded-2xl">
                  {skill.icon}
                </div>
                <span className="font-semibold text-[#f5f5f7]">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Selected Works Section */}
      <section id="projects" className="section-padding bg-[#000000]">
        <motion.div 
          className="max-w-7xl mx-auto"
          {...fadeIn}
        >
          <div className="flex flex-col items-start mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f7] flex items-baseline gap-4">
               代表项目 <span className="text-[#a1a1a6] font-normal text-2xl md:text-3xl">| Selected Works</span>
             </h2>
             <div className="w-20 h-1 bg-[#0071e3] mt-2 rounded-full" />
          </div>

          <div className="space-y-12">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-stretch`}
              >
                <div className="flex-1 bg-[#161617] rounded-3xl overflow-hidden group border border-white/5">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <span className="inline-block px-3 py-1 bg-blue-500/10 text-[#0071e3] text-xs font-bold rounded-full w-fit">
                    {project.type}
                  </span>
                  <h3 className="text-3xl font-bold text-[#f5f5f7]">{project.title}</h3>
                  <p className="text-lg text-[#a1a1a6] leading-relaxed">
                    {project.description}
                  </p>
                  <button className="flex items-center gap-2 text-[#0071e3] font-semibold group hover:gap-3 transition-all duration-300">
                    <Search className="w-5 h-5" />
                    查看项目详情
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Connect Section */}
      <section className="section-padding bg-[#161617]">
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-12"
          {...fadeIn}
        >
          <div className="flex flex-col items-center">
             <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f7] flex items-baseline gap-4">
               欢迎联系 <span className="text-[#a1a1a6] font-normal text-2xl md:text-3xl">| Let's Connect</span>
             </h2>
             <div className="w-16 h-1.5 bg-[#0071e3] mt-4 rounded-full" />
          </div>
          
          <p className="text-xl text-[#a1a1a6]">如果你对我的工作经历感兴趣，欢迎随时联系我</p>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-[#000000] p-12 rounded-3xl shadow-2xl border border-white/5 inline-block w-full max-w-2xl"
          >
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="p-4 bg-blue-500/10 rounded-2xl text-[#0071e3]">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#f5f5f7] tracking-tight">
                13541006390@163.com
              </h3>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#000000] border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[#a1a1a6] text-sm">© 2026 陈秋茹. 版权所有</p>
          <div className="flex gap-8 text-sm text-[#a1a1a6]">
            <a href="#" className="hover:text-[#f5f5f7]">LinkedIn</a>
            <a href="#" className="hover:text-[#f5f5f7]">GitHub</a>
            <a href="#" className="hover:text-[#f5f5f7]">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
