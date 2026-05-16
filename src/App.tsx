/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Users, FileText, Mic, Link, Send, MessageSquare, ArrowUpRight } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="film-grain" />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-obsidian/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="text-2xl font-display font-extrabold tracking-tighter uppercase glitch cursor-pointer">
            CYBER<span className="text-brand-pink">_</span>PORTFOLIO
          </div>
          <nav className="hidden md:flex gap-8">
            {["EXPERIENCE", "PORTFOLIO", "CONTACTS"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-surface-variant font-mono text-[11px] tracking-widest hover:text-brand-pink transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <button className="btn-outline">TELEGRAM</button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-[85vh] flex flex-col items-center justify-center text-center px-6 border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" 
             style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #ff4a8d 0%, transparent 70%)" }} />
        
        <motion.div {...fadeInUp} className="z-10">
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold uppercase italic leading-none mb-6">
            Создаю Будущее <br />
            <span className="text-brand-pink glitch">WEB3</span>
          </h1>
          <div className="section-accent max-w-2xl mx-auto mb-10 text-left md:text-center md:pl-0 md:border-l-0">
            <p className="text-surface-variant text-lg md:text-xl border-l-2 border-brand-pink md:border-l-0 pl-4 md:pl-0 inline-block">
              Крипто Энтузиаст | Комьюнити-менеджер | Контент-мейкер
            </p>
          </div>
          <button id="cta-button" className="btn-neon">
            Связаться со мной
          </button>
        </motion.div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 max-w-7xl mx-auto px-6">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-16"
        >
          <div className="section-accent">
            <span className="font-mono text-accent-cyan text-xs uppercase tracking-widest">Сферы деятельности</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold uppercase mt-2">Мой опыт и навыки</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SkillCard 
              icon={<Users className="w-10 h-10 text-accent-cyan" />}
              title="Сообщество и Модерация"
              desc="Управление Telegram и Discord каналами, стимулирование вовлеченности и органического роста комьюнити."
              tags={["DISCORD", "TELEGRAM"]}
            />
            <SkillCard 
              icon={<FileText className="w-10 h-10 text-accent-cyan" />}
              title="Контент и Образование"
              desc="Создание гайдов, перевод сложных технических статей на простой язык для массового пользователя."
              tags={["MEDIUM", "SUBSTACK"]}
            />
            <SkillCard 
              icon={<Mic className="w-10 h-10 text-accent-cyan" />}
              title="Ивенты и AMA"
              desc="Организация и проведение AMA-сессий с основателями проектов, активное взаимодействие с аудиторией."
              tags={["TWITTER SPACES", "ZOOM"]}
            />
          </div>
        </motion.div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 bg-surface-container-lowest border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div className="section-accent">
              <span className="font-mono text-accent-cyan text-xs uppercase tracking-widest">Портфолио</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold uppercase mt-2">Последние работы</h2>
            </div>
            <button className="text-surface-variant font-mono text-xs uppercase tracking-tighter underline underline-offset-8 hover:text-brand-pink transition-colors">
              Смотреть все
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <PortfolioItem 
              image="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
              title="Гайд: DeFi для новичков"
              desc="Подробное руководство по децентрализованным финансам."
            />
            <PortfolioItem 
              image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
              title="AMA с проектом MetaX"
              desc="Основные моменты и инсайды с последней сессии."
            />
            <PortfolioItem 
              image="https://images.unsplash.com/photo-1542362567-b0550bb13b56?auto=format&fit=crop&q=80&w=800"
              title="Статья: Ethereum 2.0"
              desc="Перевод и адаптация глубокого технического разбора."
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacts" className="py-24 max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="industrial-card p-12 text-center relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
            <MessageSquare className="w-64 h-64 text-brand-pink" />
          </div>
          
          <h2 className="text-4xl md:text-7xl font-display font-bold uppercase leading-tight mb-8">Давайте общаться</h2>
          <p className="text-surface-variant text-lg max-w-xl mx-auto border-t border-brand-pink/30 pt-8 mb-12">
            Готовы запустить проект или обсудить Web3 тренды? Я всегда открыт для новых возможностей.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <SocialLink icon={<Link className="w-5 h-5" />} label="TWITTER (X)" />
            <SocialLink icon={<Send className="w-5 h-5" />} label="TELEGRAM" />
            <SocialLink icon={<MessageSquare className="w-5 h-5" />} label="DISCORD" />
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-display font-extrabold tracking-tighter uppercase">
            CYBER<span className="text-brand-pink">_</span>PORTFOLIO
          </div>
          <div className="text-[10px] font-mono text-surface-variant uppercase opacity-40">
            © 2024 CRYPTO_SPEC. ALL RIGHTS RESERVED. NOIR EDITION.
          </div>
          <div className="flex gap-6">
            {["TWITTER", "TELEGRAM", "DISCORD"].map(link => (
              <a key={link} href="#" className="font-mono text-[10px] text-surface-variant hover:text-brand-pink transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

function SkillCard({ icon, title, desc, tags }: { icon: React.ReactNode, title: string, desc: string, tags: string[] }) {
  return (
    <motion.div variants={fadeInUp} className="industrial-card p-10 flex flex-col h-full">
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-display font-bold uppercase mb-4">{title}</h3>
      <p className="text-surface-variant text-sm mb-8 flex-grow">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="font-mono text-[10px] px-2 py-1 border border-white/10 text-surface-variant">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function PortfolioItem({ image, title, desc }: { image: string, title: string, desc: string }) {
  return (
    <motion.div 
      variants={fadeInUp} 
      className="group cursor-pointer"
      whileHover={{ y: -5 }}
    >
      <div className="aspect-video relative overflow-hidden border border-white/10 mb-6 grayscale hover:grayscale-0 transition-all duration-700">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-surface-obsidian/40 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      <h4 className="text-lg font-display font-bold uppercase group-hover:text-brand-pink transition-colors flex items-center gap-2">
        {title} <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </h4>
      <p className="text-surface-variant text-sm mt-3">{desc}</p>
    </motion.div>
  );
}

function SocialLink({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <a href="#" className="btn-outline flex items-center gap-3 py-3 px-8">
      <span className="text-accent-cyan">{icon}</span>
      {label}
    </a>
  );
}

