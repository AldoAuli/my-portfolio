import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Terminal, ExternalLink, Layers, Zap, Copy, Check } from "lucide-react";
import React from "react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

const handleCopy = () => {
  navigator.clipboard.writeText('aldoaulicino15@gmail.com');
  setCopied(true);
  setTimeout(() => setCopied(false), 2000); // Torna all'icona originale dopo 2 secondi
};
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const projects = [
    { 
      title: "E-commerce Microservices", 
      tech: "Java • Spring Boot • Kafka", 
      desc: "Architettura a microservizi complessa con gestione eventi tramite Kafka, comunicazione REST e pattern Circuit Breaker per la resilienza.",
      link: "https://github.com/AldoAuli/e-commerce_architettura_microservizi"
    },
    { 
      title: "Spring Development Course", 
      tech: "Proconsul Group", 
      desc: "Percorso intensivo focalizzato su Spring Framework, architetture distribuite e best practices enterprise.",
      link: "https://www.linkedin.com/in/aldo-aulicino-4648b0384/"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-mono selection:bg-green-500/30 relative">
      
      {/* --- HERO SECTION --- */}
      <header className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <motion.div {...fadeIn}>
          <div className="flex items-center gap-2 text-green-500 mb-4">
            <Terminal size={20} />
            <span className="text-sm font-bold tracking-widest uppercase italic">Aldo.init()</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            Ciao, sono <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Aldo Aulicino</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mb-8">
            Junior Java Developer | Classe 2006 | 100/100 I.T.I. <br />
            Specializzato in <span className="text-white">Spring Boot</span> e <span className="text-white">Architetture a Microservizi</span>. 
            Appassionato di sistemi distribuiti, messaggistica asincrona e codice scalabile.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.button 
              onClick={() => setIsModalOpen(true)}
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(34, 197, 94, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-green-400 transition-all flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Mail size={18} /> Contattami
            </motion.button>
            <div className="flex gap-6 items-center px-4">
              <a href="https://github.com/AldoAuli" target="_blank" rel="noreferrer">
                <Github className="cursor-pointer hover:text-green-500 transition-colors" />
              </a>
              <a href="https://www.linkedin.com/in/aldo-aulicino-4648b0384/" target="_blank" rel="noreferrer">
                <Linkedin className="cursor-pointer hover:text-green-500 transition-colors" />
              </a>
            </div>
          </div>
        </motion.div>
      </header>

      {/* --- SYSTEM LOGS (Timeline) --- */}
<section className="max-w-6xl mx-auto px-6 py-12">
  <div className="bg-[#0f0f0f] border border-white/5 rounded-xl p-6 font-mono text-sm shadow-2xl">
    <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
      <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
      <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
      <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
      <span className="text-gray-500 ml-2 text-[10px] uppercase tracking-widest">system_activity.log</span>
    </div>
    <div className="space-y-3">
      {/* ESPERIENZA LAVORATIVA (Placeholder per il futuro) */}
      <div className="flex gap-4 group">
        <span className="text-gray-600 shrink-0">[MAR 2026]</span>
        <span className="text-blue-400 font-bold shrink-0">[JOB]</span>
        <span className="text-gray-300 group-hover:text-white transition-colors">
          <span className="text-green-500 italic">Junior Java Developer</span>
        </span>
      </div>
      

      {/* CORSO PROCONSUL */}
      <div className="flex gap-4 group">
        <span className="text-gray-600 shrink-0">[DIC 2025]</span>
        <span className="text-purple-400 font-bold shrink-0">[COURSE]</span>
        <span className="text-gray-300 group-hover:text-white transition-colors">
          Proconsul Group: <span className="text-white font-semibold">Spring Development & Microservices</span> 
          <span className="text-gray-500 ml-2">(Dic 2025 - Mar 2026)</span>
        </span>
      </div>

      {/* DIPLOMA */}
      <div className="flex gap-4 group">
        <span className="text-gray-600 shrink-0">[LUG 2025]</span>
        <span className="text-yellow-500 font-bold shrink-0">[EDU]</span>
        <span className="text-gray-300 group-hover:text-white transition-colors">
          Diploma I.T.I. Informatica — <span className="text-green-400 font-bold">100/100</span>
        </span>
      </div>

      <div className="flex gap-2 items-center text-green-500/50 animate-pulse pt-2">
        <span>➜</span>
        <span className="h-[2px] w-2 bg-green-500/50"></span>
      </div>
    </div>
  </div>
</section>

      {/* --- SKILLS BENTO --- */}
      <section className="max-w-6xl mx-auto px-6 py-12">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-[#111] border border-white/5 flex items-center gap-4">
               <Layers className="text-green-500" size={32} />
               <div>
                  <h4 className="font-bold">Backend Stack</h4>
                  <p className="text-sm text-gray-500">Java, Spring Boot, Spring Cloud, Hibernate</p>
               </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#111] border border-white/5 flex items-center gap-4">
               <Zap className="text-green-500" size={32} />
               <div>
                  <h4 className="font-bold">Distributed Systems</h4>
                  <p className="text-sm text-gray-500">Apache Kafka, Microservices, REST API</p>
               </div>
            </div>
         </div>
      </section>

      {/* --- PROJECTS GRID --- */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold mb-10 flex items-center gap-2">
          <Code2 className="text-green-500" /> ./repositories
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.a
              href={project.link}
              target="_blank"
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-[#111] border border-white/10 hover:border-green-500/50 transition-all cursor-pointer relative"
            >
              <ExternalLink className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity" size={20} />
              <p className="text-xs text-green-500 mb-2 font-bold tracking-widest underline decoration-2">{project.tech}</p>
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{project.desc}</p>
            </motion.a>
          ))}
        </div>
      </section>

      <footer className="text-center py-20 text-gray-600 text-xs tracking-[0.2em]">
        © 2026 ALDO AULICINO // BUILT WITH REACT & SPRING LOGIC
      </footer>

      {/* --- TERMINAL MODAL (SPOSTATA DENTRO IL RETURN) --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-[#111] border border-green-500/30 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.1)]"
          >
            <div className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between border-b border-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <span className="text-xs text-gray-500 font-bold tracking-widest">contact.sh</span>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white transition-colors cursor-pointer">
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex gap-2">
                <span className="text-green-500">➜</span>
                <span className="text-cyan-400">~</span>
                <span className="text-white">echo $EMAIL</span>
              </div>
              <div className="pl-6 flex items-center justify-between bg-white/5 p-2 rounded-md group">
  <span className="text-green-400 font-bold break-all">
    aldoaulicino15@gmail.com
  </span>
  <button 
    onClick={handleCopy}
    className="text-gray-500 hover:text-white transition-colors p-1"
    title="Copia negli appunti"
  >
    {copied ? (
      <Check size={16} className="text-green-500" />
    ) : (
      <Copy size={16} className="cursor-pointer" />
    )}
  </button>
</div>
              
              <div className="mt-8">
                 <a 
                   href="mailto:aldoaulicino15@gmail.com"
                   className="block text-center text-xs py-2 border border-green-500/20 rounded hover:bg-green-500/10 transition-colors text-green-500 font-bold"
                 >
                   Apri client mail diretto
                 </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  
);
}