"use client";
import { motion } from "framer-motion";

export default function About() {
  const projectsInProgress = [
    { title: "Project: X-Nova", platform: "PC / Steam", status: "In Development" },
    { title: "Auraic Engine", platform: "Cross-platform", status: "Alpha" },
    { title: "Cyber-Bot AI", platform: "Telegram / Web", status: "Beta Test" },
  ];

  return (
    <div className="pt-40 pb-40 px-6 md:px-20 space-y-40">
      <section className="min-h-[60vh]">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-16 tracking-tighter italic text-white">Engineering <br /> Collective</h2>
        <div className="grid md:grid-cols-2 gap-24">
          <div className="space-y-12 text-gray-400 text-lg leading-relaxed">
            <p>Auraic Dev — это децентрализованный хаб. Мы объединили инженеров, геймдизайнеров и аналитиков из разных точек планеты, чтобы работать над задачами, которые другим кажутся невыполнимыми.</p>
            <p>Наша модель работы исключает бюрократию. Мы верим в Git, асинхронную коммуникацию и результат, который говорит сам за себя.</p>
          </div>
          <div className="border border-white/10 p-12 bg-white/[0.02] flex flex-col justify-between">
            <h4 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-500 mb-8">// Methodology</h4>
            <ul className="space-y-6 text-sm uppercase font-mono">
              <li className="flex justify-between border-b border-white/5 pb-2"><span>Scrum / Agile</span><span>100%</span></li>
              <li className="flex justify-between border-b border-white/5 pb-2"><span>Remote First</span><span>Global</span></li>
              <li className="flex justify-between border-b border-white/5 pb-2"><span>Open Source</span><span>Contributor</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* ТВОЙ БЛОК: SOON / IN PROGRESS */}
      <section>
        <div className="mb-16">
          <h3 className="text-xs uppercase tracking-[0.5em] text-gray-600 mb-4">// Labs / In Progress</h3>
          <h4 className="text-3xl font-bold uppercase tracking-tighter">Текущие разработки</h4>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {projectsInProgress.map((item, i) => (
            <div key={i} className="relative aspect-square border border-white/10 bg-white/[0.03] p-10 flex flex-col justify-between overflow-hidden group">
              {/* Желтая лента */}
              <div className="absolute top-4 -right-10 bg-yellow-500 text-black font-black text-[9px] px-10 py-1 rotate-45 uppercase tracking-widest shadow-xl">
                Development
              </div>
              
              <div className="space-y-4">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Project_ID: 00{i+1}</span>
                <h5 className="text-3xl font-black uppercase tracking-tighter leading-none">{item.title}</h5>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-[9px] text-gray-600 uppercase font-bold">Platform:</span>
                  <p className="text-xs text-white font-mono">{item.platform}</p>
                </div>
                <div className="py-2 px-4 border border-yellow-500/30 text-yellow-500 inline-block text-[10px] font-bold uppercase tracking-widest bg-yellow-500/5 animate-pulse">
                   SOON
                </div>
              </div>
              
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center p-10">
                 <p className="text-black text-center font-bold text-xs uppercase tracking-widest">Информация под NDA. <br/> Ожидайте анонса.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}