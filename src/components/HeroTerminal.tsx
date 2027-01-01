import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

type Step = { cmd: string; out: string[] };

const d = portfolioData;
const job = d.experience[0];

const script: Step[] = [
  { cmd: "whoami", out: [`${d.name.toLowerCase()} · ${job.role.toLowerCase()} @ ${job.company.toLowerCase()}`] },
  { cmd: "ls ~/projects", out: [d.projects.map((p) => p.title.toLowerCase().replace(/\s+/g, "-")).join("  ")] },
  { cmd: "cat stack.txt", out: [[...d.skills.languages.slice(0, 3), ...d.skills.frameworks.slice(0, 2)].join(" · ")] },
  { cmd: "./status --now", out: [`● open to opportunities · ${d.location.toLowerCase()}`] },
];

const CREAM = "#E1E0CC";
const TYPE_MS = 55;
const OUT_DELAY = 350;
const STEP_PAUSE = 900;
const LOOP_PAUSE = 3500;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const HeroTerminal: React.FC = () => {
  const [done, setDone] = useState<Step[]>([]);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(script);
      return;
    }
    let cancelled = false;
    (async () => {
      await sleep(1200);
      while (!cancelled) {
        for (const step of script) {
          for (let i = 1; i <= step.cmd.length && !cancelled; i++) {
            setTyping(step.cmd.slice(0, i));
            await sleep(TYPE_MS + Math.random() * 40);
          }
          await sleep(OUT_DELAY);
          if (cancelled) return;
          setTyping("");
          setDone((prev) => [...prev, step]);
          await sleep(STEP_PAUSE);
        }
        await sleep(LOOP_PAUSE);
        if (cancelled) return;
        setDone([]);
        await sleep(400);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const prompt = (
    <span className="select-none" style={{ color: "rgba(225,224,204,0.45)" }}>
      <span style={{ color: "#c8b26a" }}>mitesh</span>
      <span>:~$ </span>
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl overflow-hidden border backdrop-blur-md shadow-2xl"
      style={{ background: "rgba(8,8,8,0.55)", borderColor: "rgba(225,224,204,0.1)" }}
      aria-label="Terminal introduction"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "rgba(225,224,204,0.08)" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 text-[11px] font-mono" style={{ color: "rgba(225,224,204,0.4)" }}>
          ~/mitesh — zsh
        </span>
      </div>

      <div className="px-5 py-4 font-mono text-[12px] lg:text-[13px] leading-relaxed h-[12.5rem] overflow-hidden flex flex-col justify-end" style={{ color: CREAM }}>
        {done.map((step) => (
          <div key={step.cmd} className="mb-2">
            <div>
              {prompt}
              {step.cmd}
            </div>
            {step.out.map((line, i) => (
              <div
                key={i}
                className="whitespace-pre-wrap break-words"
                style={{ color: line.startsWith("●") ? "#6ee7a8" : "rgba(225,224,204,0.6)" }}
              >
                {line}
              </div>
            ))}
          </div>
        ))}
        <div>
          {prompt}
          {typing}
          <span className="inline-block w-[0.55em] h-[1.1em] align-[-0.2em] ml-0.5 animate-pulse" style={{ background: CREAM }} />
        </div>
      </div>
    </motion.div>
  );
};
