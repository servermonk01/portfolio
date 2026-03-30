'use client';

import { motion } from 'framer-motion';
import { Mail, ExternalLink, Cpu, Code2, BrainCircuit, LineChart, GraduationCap, Award, BookOpen, Terminal, ChevronRight } from 'lucide-react';

// Custom SVG for GitHub
const GithubIcon = ({ size = 28 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.2 5.2 0 0 0-1.4-3.6 5.3 5.3 0 0 0-.1-3.5s-1.1-.35-3.5 1.25a12.8 12.8 0 0 0-6 0C6.1 2.5 5 2.85 5 2.85a5.3 5.3 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Custom SVG for LinkedIn
const LinkedinIcon = ({ size = 28 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <main className="min-h-screen text-slate-300 selection:bg-cyan-500/30 font-sans overflow-hidden relative">
      
      {/* 1. The Tech / Monitor Background Image */}
      <div 
        className="fixed inset-0 z-[-3] w-full h-full"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2940&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* 2. Dark Frosted Glass Overlay */}
      <div className="fixed inset-0 z-[-2] w-full h-full bg-slate-950/85 backdrop-blur-[3px]" />

      {/* 3. Subtle Neon Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/15 blur-[150px] pointer-events-none z-[-1]" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/15 blur-[150px] pointer-events-none z-[-1]" />

      {/* Glassmorphism Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-slate-950/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-extrabold tracking-tighter text-white">Harshit<span className="text-cyan-400"> Garg</span></span>
          <a href="mailto:harshit.career6@gmail.com" className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold rounded-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300">
            Contact Me
          </a>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20 relative z-10">
        
        {/* HERO SECTION */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="min-h-[85vh] flex flex-col justify-center relative"
        >
          {/* NEW: Floating Animated GIF Frame */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{ 
              opacity: { duration: 0.8 },
              scale: { duration: 0.8 },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" } 
            }}
            className="mb-8 relative w-28 h-28 md:w-32 md:h-32"
          >
            {/* Glowing background pulse for the GIF */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-2xl blur-xl opacity-40 animate-pulse"></div>
            
            {/* The Glass Container with the GIF */}
            <div className="relative w-full h-full bg-slate-900 border border-slate-700/50 rounded-2xl overflow-hidden flex items-center justify-center shadow-2xl">
              <img 
                src="https://cdn.sanity.io/images/ordgikwe/production/a830c5182852e35bcd0dc07b90122f07ecd15f48-700x525.gif?w=700&h=525&auto=format" 
                alt="Coding Animation" 
                className="w-full h-full object-cover opacity-90 scale-110"
              />
              <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none"></div>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-sm font-medium text-cyan-300 w-fit mb-8 shadow-[0_0_15px_rgba(6,182,212,0.1)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            SDE Intern @ STMicroelectronics
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Building next generation <br />
            intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">
              software systems.
            </span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
            I am a Software Development Engineer delivering production-ready OTA Machine Learning pipelines and CES-featured AR solutions. Supported by an M.Tech in AI and two first-author IEEE publications.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-6">
            <a href="https://github.com/servermonk01" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
              <GithubIcon size={30} />
            </a>
            <a href="https://linkedin.com/in/harshit-garg0101" target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
              <LinkedinIcon size={30} />
            </a>
            <a href="mailto:harshit.career6@gmail.com" className="text-slate-300 hover:text-cyan-400 transition-colors">
              <Mail size={30} />
            </a>
            <div className="h-8 w-px bg-slate-700 mx-2 hidden md:block"></div>
            {/* Availability Tag */}
            <div className="flex items-center gap-2 text-slate-300 text-sm font-medium bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-lg border border-slate-700/50">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"></span>
              Available for Full-Time Roles (2026)
            </div>
          </motion.div>
        </motion.section>

        {/* TECHNICAL SKILLS */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeIn}
          className="py-20 border-t border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-10">
            <Terminal className="text-cyan-400" size={24} />
            <h2 className="text-3xl font-bold text-white tracking-tight">Technical Arsenal</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">Programming & Core</h3>
                <div className="flex flex-wrap gap-2">
                  {['Java', 'Python', 'C', 'C++', 'Data Structures & Algorithms', 'OS', 'DBMS'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-md text-sm text-slate-300 hover:border-cyan-500/50 transition-colors">{skill}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">AI & Machine Learning</h3>
                <div className="flex flex-wrap gap-2">
                  {['Deep Learning', 'NLP', 'Machine Learning', 'Neural Networks', 'LLMs', 'Pattern Recognition'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-violet-950/40 backdrop-blur-sm border border-violet-900/40 rounded-md text-sm text-violet-300 hover:border-violet-500/50 transition-colors">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">Android & Mobile</h3>
                <div className="flex flex-wrap gap-2">
                  {['Android SDK', 'Kotlin', 'Jetpack Compose', 'Android Studio'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-cyan-950/40 backdrop-blur-sm border border-cyan-900/40 rounded-md text-sm text-cyan-300 hover:border-cyan-500/50 transition-colors">{skill}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3">Tools & Analytics</h3>
                <div className="flex flex-wrap gap-2">
                  {['SQL', 'MySQL', 'Power BI', 'Tableau', 'Git', 'VS Code', 'Big Data Analytics'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-md text-sm text-slate-300 hover:border-blue-500/50 transition-colors">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* WORK EXPERIENCE */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="py-20 border-t border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-12">
            <Cpu className="text-violet-400" size={28} />
            <h2 className="text-3xl font-bold text-white tracking-tight">Work Experience</h2>
          </div>
          
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            
            {/* STMicro */}
            <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-950 text-cyan-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <BrainCircuit size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900/70 backdrop-blur-md border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/30 transition-colors">
                <div className="flex flex-col mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">Software Development Engineer Intern</h3>
                  <div className="text-cyan-400 font-medium">STMicroelectronics Pvt. Ltd.</div>
                  <div className="text-sm text-slate-400 font-mono mt-2">Jul 2025 — Jun 2026</div>
                </div>
                <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
                  <li className="flex gap-2"><ChevronRight size={16} className="text-cyan-500 shrink-0 mt-0.5" /> Architected an Over-The-Air (OTA) ML pipeline integrating STAIoT Cloud into the ST Robotics app for dynamic flashing and real-time edge AI inference.</li>
                  <li className="flex gap-2"><ChevronRight size={16} className="text-cyan-500 shrink-0 mt-0.5" /> Deployed ST Robotics v1.3 & v1.4 to Google Play, implementing a Terrain Classification engine using on-sensor Machine Learning Cores (MLC).</li>
                  <li className="flex gap-2"><ChevronRight size={16} className="text-cyan-500 shrink-0 mt-0.5" /> Developed the ST XR app for AR smart glasses (STEVAL-ARKIT1CB), showcased at CES USA, building a low-latency BLE bridge for high-throughput telemetry.</li>
                  <li className="flex gap-2"><ChevronRight size={16} className="text-cyan-500 shrink-0 mt-0.5" /> Designed a Real-Time Wear Pose tracking system using sensor fusion to render a 3D head model and classify spatial gestures.</li>
                </ul>
              </div>
            </motion.div>

            {/* Coding Blocks */}
            <motion.div variants={fadeIn} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-950 text-violet-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Code2 size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900/70 backdrop-blur-md border border-slate-800 p-6 rounded-2xl hover:border-violet-500/30 transition-colors">
                <div className="flex flex-col mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">Co-Mentor</h3>
                  <div className="text-violet-400 font-medium">Coding Blocks Pvt. Ltd.</div>
                  <div className="text-sm text-slate-400 font-mono mt-2">Dec 2022 — Feb 2024</div>
                </div>
                <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
                  <li className="flex gap-2"><ChevronRight size={16} className="text-violet-500 shrink-0 mt-0.5" /> Delivered live DSA sessions to 500+ students, achieving an average student satisfaction rating of 4.8/5.</li>
                  <li className="flex gap-2"><ChevronRight size={16} className="text-violet-500 shrink-0 mt-0.5" /> Engineered algorithmic coding challenges for Codeskiller, establishing frameworks that drove a 25% increase in active user engagement.</li>
                  <li className="flex gap-2"><ChevronRight size={16} className="text-violet-500 shrink-0 mt-0.5" /> Conducted rigorous code reviews and debugging sessions in Java and C++, mentoring developers in OOP and scalable software best practices.</li>
                </ul>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* FEATURED PROJECTS */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="py-20 border-t border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-10">
            <LineChart className="text-cyan-400" size={28} />
            <h2 className="text-3xl font-bold text-white tracking-tight">Major Projects</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* SenseBehave */}
            <motion.div variants={fadeIn} className="bg-slate-900/70 backdrop-blur-md border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] transition-all duration-300 flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-3">SenseBehave: Multimodal Edge AI Driver Classifier</h3>
              <p className="text-slate-300 text-sm mb-4 flex-grow leading-relaxed">
                Engineered a 1D-CNN sensor fusion architecture processing EEG/EMG/GSR data to predict 5 driving intents with 63% accuracy. Optimized using TF Lite INT8 quantization for strict MCU constraints (12.4 KB Flash, 3.1 KB RAM). Simulated split-second (4.73 ms) cognitive intent inference.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/50 px-2 py-1 rounded">TensorFlow/Keras</span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/50 px-2 py-1 rounded">MNE-Python</span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/50 px-2 py-1 rounded">Chart.js</span>
              </div>
            </motion.div>

            {/* Proactive DevOps */}
            <motion.div variants={fadeIn} className="bg-slate-900/70 backdrop-blur-md border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 hover:border-violet-500/40 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)] transition-all duration-300 flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-3">Proactive DevOps AI Agent</h3>
              <p className="text-slate-300 text-sm mb-4 flex-grow leading-relaxed">
                Engineered an autonomous AIOps agent utilizing LLMs and LangChain for automated incident response. Architected a live RAG pipeline triggered by a Prophet time-series forecasting model, visualized via an interactive Streamlit dashboard.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[11px] font-mono text-violet-300 bg-violet-950/60 border border-violet-800/50 px-2 py-1 rounded">LLMs & LangChain</span>
                <span className="text-[11px] font-mono text-violet-300 bg-violet-950/60 border border-violet-800/50 px-2 py-1 rounded">RAG Pipeline</span>
                <span className="text-[11px] font-mono text-violet-300 bg-violet-950/60 border border-violet-800/50 px-2 py-1 rounded">Streamlit</span>
              </div>
            </motion.div>

            {/* Predictive ESG */}
            <motion.div variants={fadeIn} className="bg-slate-900/70 backdrop-blur-md border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 hover:border-blue-500/40 transition-all duration-300 flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-3">Predictive ESG Risk Analysis Dashboard</h3>
              <p className="text-slate-300 text-sm mb-4 flex-grow leading-relaxed">
                Built an end-to-end Data Analytics pipeline using Pandas and Scikit-learn to assess supply chain risks. Integrated a Hugging Face Transformer model with NewsAPI for real-time NLP sentiment analysis, mapped to a dynamic Power BI dashboard.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[11px] font-mono text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2 py-1 rounded">Scikit-Learn</span>
                <span className="text-[11px] font-mono text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2 py-1 rounded">Hugging Face NLP</span>
                <span className="text-[11px] font-mono text-blue-300 bg-blue-950/60 border border-blue-800/50 px-2 py-1 rounded">Power BI</span>
              </div>
            </motion.div>

            {/* Serpent Saga */}
            <motion.div variants={fadeIn} className="bg-slate-900/70 backdrop-blur-md border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 hover:border-emerald-500/40 transition-all duration-300 flex flex-col h-full">
              <h3 className="text-xl font-bold text-white mb-3">Serpent Saga</h3>
              <p className="text-slate-300 text-sm mb-4 flex-grow leading-relaxed">
                Developed an interactive web application from scratch using HTML5 Canvas, demonstrating strong fundamentals in frontend rendering, complex array manipulation, and OOP principles for collision detection.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-800/50 px-2 py-1 rounded">HTML5 Canvas</span>
                <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-800/50 px-2 py-1 rounded">JavaScript (OOP)</span>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* IEEE RESEARCH */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="py-20 border-t border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-10">
            <BookOpen className="text-cyan-400" size={28} />
            <h2 className="text-3xl font-bold text-white tracking-tight">IEEE Research Publications</h2>
          </div>
          
          <div className="space-y-4">
            <motion.a variants={fadeIn} href="https://doi.org/10.1109/ICCSAI64074.2025.11063978" target="_blank" rel="noreferrer" className="block bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 md:p-8 rounded-2xl hover:bg-slate-800/80 hover:border-cyan-500/40 transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start gap-6">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                    Optimizing Visibility in Hazed Images: A Hybrid Approach with Dark Channel Prior, Guided Filtering, and Wavelets
                  </h3>
                  <div className="text-sm text-cyan-500 font-mono mb-3">Published: IEEE Xplore, 2025</div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Developed a novel image dehazing algorithm for safety-critical AI applications like autonomous driving. Validated effectiveness using contrast, entropy, and perceptual fog density metrics.
                  </p>
                </div>
                <ExternalLink className="text-slate-500 group-hover:text-cyan-400 shrink-0 mt-1 transition-colors" size={24} />
              </div>
            </motion.a>

            <motion.a variants={fadeIn} href="https://doi.org/10.1109/IC2SDT68218.2025.11383579" target="_blank" rel="noreferrer" className="block bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 md:p-8 rounded-2xl hover:bg-slate-800/80 hover:border-violet-500/40 transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-violet-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="flex justify-between items-start gap-6">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-violet-400 transition-colors mb-2">
                    Integrated Multi-Domain Dehazing Using Wavelet-Guided Contrast Enhancement and Adaptive Filtering
                  </h3>
                  <div className="text-sm text-violet-400 font-mono mb-3">Published: IEEE Xplore, 2026</div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Engineered the EVWD framework (O(N log N) complexity), achieving over a 50% reduction in perceptual fog density on benchmark datasets for high-visibility imaging in remote sensing.
                  </p>
                </div>
                <ExternalLink className="text-slate-500 group-hover:text-violet-400 shrink-0 mt-1 transition-colors" size={24} />
              </div>
            </motion.a>
          </div>
        </motion.section>

        {/* EDUCATION & CERTIFICATIONS */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="py-20 border-t border-slate-800/50 grid md:grid-cols-2 gap-12"
        >
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-cyan-400" size={28} />
              <h2 className="text-2xl font-bold text-white tracking-tight">Education</h2>
            </div>
            <div className="space-y-8">
              <motion.div variants={fadeIn} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-cyan-500 before:rounded-full">
                <h3 className="text-lg font-bold text-white">Master of Technology | AI (CS)</h3>
                <div className="text-cyan-400 font-medium mb-1">Delhi Technological University</div>
                <div className="flex justify-between items-center text-sm text-slate-400 font-mono">
                  <span>Aug 2024 - Jul 2026</span>
                  <span className="text-white bg-slate-800 px-2 py-0.5 rounded">9.08 CGPA</span>
                </div>
              </motion.div>

              <motion.div variants={fadeIn} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-slate-500 before:rounded-full">
                <h3 className="text-lg font-bold text-white">Bachelor of Technology</h3>
                <div className="text-slate-300 font-medium mb-1">Thapar Institute of Engineering and Technology</div>
                <div className="flex justify-between items-center text-sm text-slate-400 font-mono">
                  <span>Aug 2019 - Jul 2023</span>
                  <span className="text-white bg-slate-800 px-2 py-0.5 rounded">8.48 CGPA</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Award className="text-violet-400" size={28} />
              <h2 className="text-2xl font-bold text-white tracking-tight">Certifications</h2>
            </div>
            <div className="space-y-4">
              <motion.div variants={fadeIn} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-violet-500/40 transition-colors">
                <div>
                  <div className="font-bold text-white group-hover:text-violet-300 transition-colors">Introduction to LLMs</div>
                  <div className="text-sm text-slate-400">NPTEL, IIT Bombay & IIT Delhi</div>
                </div>
                <Award className="text-slate-600" size={20} />
              </motion.div>
              
              <motion.div variants={fadeIn} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-violet-500/40 transition-colors">
                <div>
                  <div className="font-bold text-white group-hover:text-violet-300 transition-colors">Cyber Security and Privacy</div>
                  <div className="text-sm text-slate-400">NPTEL, IIT Madras</div>
                </div>
                <Award className="text-slate-600" size={20} />
              </motion.div>

              <motion.div variants={fadeIn} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-violet-500/40 transition-colors">
                <div>
                  <div className="font-bold text-white group-hover:text-violet-300 transition-colors">Java Master Course</div>
                  <div className="text-sm text-slate-400">Coding Blocks</div>
                </div>
                <Award className="text-slate-600" size={20} />
              </motion.div>
            </div>
          </div>
        </motion.section>
        
        {/* Footer */}
        
      </div>
    </main>
  );
}