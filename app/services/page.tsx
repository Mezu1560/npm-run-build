"use client";
import { Gamepad2, Globe, Zap, Cpu, Shield, Database } from "lucide-react";

export default function Services() {
  const stack = [
    { icon: <Gamepad2 size={24}/>, t: "Unity Engine", d: "Разработка высокооптимизированных игр на C#. Написание кастомных шейдеров и систем частиц." },
    { icon: <Globe size={24}/>, t: "Frontend Ops", d: "Next.js и React приложения с упором на скорость загрузки и SEO." },
    { icon: <Zap size={24}/>, t: "Automation", d: "Создание ботов и систем автоматизации на Python и Node.js." },
    { icon: <Database size={24}/>, t: "Data Systems", d: "Проектирование баз данных: PostgreSQL, Redis, MongoDB." },
    { icon: <Shield size={24}/>, t: "Code Audit", d: "Глубокая проверка безопасности и оптимизация существующего кода." },
    { icon: <Cpu size={24}/>, t: "System Dev", d: "Низкоуровневая разработка и работа с системными API." },
  ];

  return (
    <div className="w-full px-6 md:px-20 py-10 space-y-20">
      <div className="space-y-4">
        <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter italic opacity-20 leading-none">
          Capabilities
        </h2>
        <h3 className="text-3xl md:text-6xl font-black uppercase tracking-tighter text-white">
          Specialization
        </h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
        {stack.map((s, i) => (
          <div key={i} className="bg-black p-10 hover:bg-white hover:text-black transition-all duration-500 group">
            <div className="mb-6 opacity-40 group-hover:opacity-100">{s.icon}</div>
            <h4 className="text-xl font-bold uppercase mb-2 tracking-tight">{s.t}</h4>
            <p className="text-sm opacity-50 group-hover:opacity-100 leading-relaxed font-sans">{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}