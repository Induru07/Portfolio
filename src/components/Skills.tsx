import React from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Cpu,
  Database,
  Cloud,
  Layers,
  Award,
  Terminal,
  Bot,
} from 'lucide-react';

export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full bg-[#09090b] text-neutral-100 py-20 sm:py-28 px-6 sm:px-8 lg:px-12 relative overflow-hidden"
    >
      {/* Subtle radial glow in background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#3b66ff]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Header matching Figma */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-[#3b66ff] font-semibold mb-3 block"
          >
            Engineering Arsenal
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight"
          >
            Skills that fuel my
            <br />
            passion
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* Card 1: Backend & Distributed Systems */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              {/* Tech Badges Row */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'Java', color: '#f89820', bg: '#2b1a05' },
                  { name: 'Spring Boot', color: '#6db33f', bg: '#0e2308' },
                  { name: 'Node.js', color: '#339933', bg: '#081d08' },
                  { name: 'Express', color: '#ffffff', bg: '#222225' },
                  { name: 'Python', color: '#38bdf8', bg: '#092537' },
                  { name: 'REST APIs', color: '#009688', bg: '#03201d' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Server className="w-4 h-4 text-[#3b66ff]" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Back-End &amp; Distributed Systems
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Developing robust server-side logic, concurrency-safe repository
                locking, and RESTful micro-architectures to power scalable
                applications.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Pessimistic Locking
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                JWT Auth
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Microservices
              </span>
            </div>
          </motion.div>

          {/* Card 2: Systems, Embedded & Robotics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'C', color: '#a8b9cc', bg: '#141d27' },
                  { name: 'C++', color: '#00599c', bg: '#061a33' },
                  { name: 'ESP32', color: '#e7352f', bg: '#2b0c0a' },
                  { name: 'PlatformIO', color: '#f16429', bg: '#2c150b' },
                  { name: 'VHDL', color: '#00b4d8', bg: '#03212c' },
                  { name: 'RISC-V', color: '#ef4444', bg: '#2b0c0a' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Systems, Embedded &amp; Robotics
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Low-level hardware interfacing, microcontroller firmware, PID
                closed-loop motor velocity control, and FPGA digital logic design.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                FreeRTOS
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Hardware ISRs
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                I2C / SPI
              </span>
            </div>
          </motion.div>

          {/* Card 3: Programming Languages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'Java', color: '#f89820', bg: '#2b1a05' },
                  { name: 'C++', color: '#00599c', bg: '#061a33' },
                  { name: 'C', color: '#a8b9cc', bg: '#141d27' },
                  { name: 'Python', color: '#38bdf8', bg: '#092537' },
                  { name: 'JavaScript', color: '#f7df1e', bg: '#292505' },
                  { name: 'TypeScript', color: '#3178c6', bg: '#0b1d33' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Programming Languages
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Proficient in algorithmic problem-solving, clean code design, and
                applying language paradigms to implement memory-efficient data
                structures.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                OOP
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Memory Management
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Strong Typing
              </span>
            </div>
          </motion.div>

          {/* Card 4: Database Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'PostgreSQL', color: '#336791', bg: '#0c1b29' },
                  { name: 'MySQL', color: '#00758f', bg: '#051d24' },
                  { name: 'MongoDB', color: '#47a248', bg: '#0e2410' },
                  { name: 'Redis', color: '#dc382d', bg: '#2b0c0a' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-cyan-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Database Management
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Designing, indexing, and optimizing relational schemas and
                document stores with strict ACID transactional guarantees and caching.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Query Optimization
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                ACID Locking
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Schema Design
              </span>
            </div>
          </motion.div>

          {/* Card 5: Autonomous Systems & Simulation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'PyBullet', color: '#ff6f00', bg: '#2b1404' },
                  { name: 'SLAM', color: '#10b981', bg: '#062319' },
                  { name: 'PID', color: '#38bdf8', bg: '#082536' },
                  { name: 'Filter', color: '#a855f7', bg: '#1f0d33' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-purple-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Autonomous Navigation &amp; SLAM
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Ground-truth-free localization, Monte Carlo particle filtering,
                ray-cast LiDAR emulation, and 2D grid occupancy mapping.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Particle Filter
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Sensor Fusion
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Physics Simulation
              </span>
            </div>
          </motion.div>

          {/* Card 6: Cloud, Tooling & Verification */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2.5 mb-6">
                {[
                  { name: 'Git', color: '#f05032', bg: '#2c0f0a' },
                  { name: 'GitHub', color: '#ffffff', bg: '#222225' },
                  { name: 'Cloudflare', color: '#f38020', bg: '#2b1605' },
                  { name: 'Vivado', color: '#dc2626', bg: '#2b0a0a' },
                  { name: 'IntelliJ', color: '#fe315d', bg: '#2c0912' },
                  { name: 'VS Code', color: '#007acc', bg: '#051c2f' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs shadow-inner border border-white/10"
                    style={{ backgroundColor: item.bg, color: item.color }}
                    title={item.name}
                  >
                    {item.name.slice(0, 2).toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <Cloud className="w-4 h-4 text-orange-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Cloud, Tooling &amp; Verification
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Cloudflare edge deployment &amp; tunnels, hardware synthesis with
                Vivado, git PR workflows, and IDE-driven development environments.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Cloudflare Pages
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                Hardware Synthesis
              </span>
              <span className="text-[11px] font-mono text-neutral-300 bg-white/5 px-2 py-0.5 rounded">
                CI/CD
              </span>
            </div>
          </motion.div>

          {/* Card 7: Core Computer Science Concepts (Wide Bento Card) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 md:col-span-2 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-5 h-5 text-[#3b66ff]" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Core Computer Science Concepts
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 mb-6 leading-relaxed">
                Demonstrating a strong theoretical foundation in core computer
                science principles, problem-solving, system design, and algorithmic
                computing techniques.
              </p>

              {/* Pill capsules matching screenshot 1 */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {[
                  'Operating Systems',
                  'Computer Networks',
                  'Object-Oriented Programming',
                  'Data Structures & Algorithms',
                  'System Design',
                  'Concurrency & Locking',
                  'Computer Architecture',
                  'Digital Logic',
                ].map((concept, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-700/80 text-xs font-mono text-neutral-200 hover:border-neutral-400 hover:text-white transition-colors"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 8: Personal Development & Leadership */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Personal &amp; Leadership
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 mb-6 leading-relaxed">
                Committed to collaborative execution, technical leadership, and
                continuous self-development.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  'Technical Leadership',
                  'Problem Solving',
                  'Event Organization',
                  'Communication',
                  'Time Management',
                ].map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-700/80 text-xs font-mono text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
