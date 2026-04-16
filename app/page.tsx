"use client";
import { motion } from "framer-motion";
import { Terminal, Zap, Shield, Cpu, MessageSquare, ArrowRight, Code2, Globe } from "lucide-react";

export default function Home() {
  const DISCORD_LINK = "https://discord.gg/dR6SAMJC";

  return (
    <div className="flex flex-col w-full">
      {/* 1. HERO - Масштабный старт */}
      <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="text-blue-500 text-[10px] tracking-[0.5em] uppercase mb-6 block font-bold">// Initializing System</span>
          <h1 className="text-[12vw] md:text-[10vw] font-black uppercase leading-[0.85] tracking-tighter mb-12">
            Auraic <br /> <span className="text-white/10 italic">Collective</span>
          </h1>
          <div className="grid md:grid-cols-2 gap-16 border-t border-white/10 pt-12">
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              Универсальный инженерный узел. Мы проектируем масштабируемую логику, иммерсивные миры и автономные системы. Наш код — это фундамент для проектов, не знающих границ.
            </p>
            <div className="flex flex-col gap-4 text-[10px] uppercase tracking-widest text-gray-600 font-mono">
              <div className="flex justify-between border-b border-white/5 pb-2"><span>Connection</span><span className="text-blue-500 italic">Encrypted</span></div>
              <div className="flex justify-between border-b border-white/5 pb-2"><span>Protocol</span><span className="text-white">v.4.0.0_STABLE</span></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. DISCORD CTA - Главная кнопка */}
      <section className="py-32 md:py-60 px-6 md:px-20 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-20">
          <div className="text-center lg:text-left space-y-6">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Build <br /> <span className="text-blue-500">Together</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl font-light leading-relaxed">
              Наш Discord — это операционный штаб. Стань частью сети Auraic, участвуй в разработке и получай доступ к закрытым проектам.
            </p>
          </div>
          <a href={DISCORD_LINK} target="_blank" className="group relative bg-white text-black px-12 py-10 md:px-20 overflow-hidden transition-all duration-500">
            <div className="relative z-10 flex items-center gap-6">
              <MessageSquare size={32} />
              <span className="text-2xl font-black uppercase tracking-tighter">Enter Network</span>
            </div>
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </a>
        </div>
      </section>

      {/* 3. CORE MANIFESTO - Большой текст */}
      <section className="py-40 px-6 md:px-20">
        <div className="max-w-4xl mx-auto space-y-20">
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-[0.5em] text-gray-700 font-bold italic">// Manifesto</h3>
            <p className="text-3xl md:text-6xl font-medium tracking-tight leading-tight">
              Мы верим в чистую инженерию. В мире мусорного софта мы выбираем путь оптимизации и долговечности.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-16 text-gray-500 leading-relaxed text-lg">
            <p>Auraic — это децентрализованный коллектив. Мы не признаем офисов и границ. Только код, только результат. Наша инфраструктура построена на доверии и техническом совершенстве.</p>
            <p>Каждый узел нашей сети вносит вклад в общую базу знаний, позволяя нам решать задачи, которые не под силу локальным студиям.</p>
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL GRID - Объемная секция */}
      <section className="py-40 px-6 md:px-20 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {[
            { icon: <Code2 />, t: "Pure Dev", d: "Написание отказоустойчивого кода на C#, Python и TS." },
            { icon: <Shield />, t: "Security", d: "Глубокий аудит и защита цифровых активов." },
            { icon: <Zap />, t: "Performance", d: "Оптимизация систем под экстремальные нагрузки." },
            { icon: <Globe />, t: "Global Reach", d: "Развертывание инфраструктуры в любой точке мира." }
          ].map((item, i) => (
            <div key={i} className="bg-black p-12 hover:bg-white hover:text-black transition-all duration-500 group">
              <div className="mb-8 text-gray-700 group-hover:text-black transition-colors">{item.icon}</div>
              <h4 className="text-xl font-bold uppercase mb-4 tracking-tighter">{item.t}</h4>
              <p className="text-xs opacity-50 group-hover:opacity-100 leading-relaxed font-sans">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PIPELINE - Процесс работы */}
      <section className="py-40 px-6 md:px-20 bg-white/[0.01]">
        <h3 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-20 italic">Process.Log()</h3>
        <div className="space-y-12">
           {["Analyze", "Prototype", "Build", "Secure", "Deploy"].map((step, i) => (
             <div key={i} className="flex gap-10 items-center border-b border-white/5 pb-10">
               <span className="text-5xl font-black opacity-10 font-mono italic">0{i+1}</span>
               <h4 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter">{step}</h4>
               <ArrowRight className="ml-auto opacity-20 hidden md:block" />
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}