import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SPRITE = "/images/dragon-sprite.png";
const COLS = 3;
const ROWS = 4;
const FRAME_W = 191;
const FRAME_H = 161;
const SCALE = 0.72;

// Row 3 is the side view facing left, so the dragon looks into the page from the corner.
const ROW_IDLE = 3;
const ROW_ROAR = 2;
const FRAME_SEQUENCE = [0, 1, 2, 1];

const FIRE_PARTICLES = [
  { dx: -6, dy: -95, size: 18, delay: 0, hue: 0 },
  { dx: 10, dy: -110, size: 24, delay: 0.03, hue: 1 },
  { dx: -14, dy: -85, size: 15, delay: 0.05, hue: 2 },
  { dx: 3, dy: -130, size: 26, delay: 0.09, hue: 0 },
  { dx: -20, dy: -110, size: 14, delay: 0.12, hue: 2 },
  { dx: 18, dy: -90, size: 16, delay: 0.14, hue: 1 },
  { dx: 0, dy: -150, size: 12, delay: 0.2, hue: 2 },
];

const FIRE_GRADIENTS = [
  "radial-gradient(circle, #fff6d0 0%, #ffcf5e 28%, #ff8a1e 55%, #ff3d00 78%, transparent 82%)",
  "radial-gradient(circle, #fff9e0 0%, #ffd873 25%, #ff9a2e 50%, #ff5a0e 75%, transparent 80%)",
  "radial-gradient(circle, #ffe9b0 0%, #ffb648 30%, #ff7a1a 58%, #e6350a 80%, transparent 84%)",
];

const PHRASES = [
  "Rawr! 🔥",
  "Don't poke the dragon.",
  "You woke me up!",
  "Careful, I bite.",
  "Hire this guy already.",
  "I'm the one he named a project after.",
];

const scrollToCaraxes = () =>
  document.getElementById("project-caraxes")?.scrollIntoView({ behavior: "smooth", block: "center" });

export const DragonMascot = () => {
  const [visible, setVisible] = useState(false);
  const [awake, setAwake] = useState(false);
  const [row, setRow] = useState(ROW_IDLE);
  const [col, setCol] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const [jumpKey, setJumpKey] = useState(0);
  const [breathing, setBreathing] = useState(false);
  const timers = useRef<number[]>([]);
  const frameTick = useRef(0);
  const phraseIdx = useRef(0);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Appear once the visitor scrolls past most of the hero.
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate frames only while on screen; idle is slow, roar is fast.
  useEffect(() => {
    if (!visible || (reduced && row === ROW_IDLE)) return;
    frameTick.current = 0;
    const id = window.setInterval(() => {
      frameTick.current = (frameTick.current + 1) % FRAME_SEQUENCE.length;
      setCol(FRAME_SEQUENCE[frameTick.current]);
    }, row === ROW_ROAR ? 130 : 420);
    return () => window.clearInterval(id);
  }, [row, visible, reduced]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const wake = () => {
    setBubble(PHRASES[phraseIdx.current++ % PHRASES.length]);
    setJumpKey((k) => k + 1);
    setRow(ROW_ROAR);
    setBreathing(!reduced);
    setAwake(true);

    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [
      window.setTimeout(() => setBreathing(false), 950),
      window.setTimeout(() => setRow(ROW_IDLE), 1000),
      window.setTimeout(() => setBubble(null), 4500),
      window.setTimeout(() => setAwake(false), 4500),
    ];
  };

  const frameStyle: CSSProperties = {
    width: FRAME_W * SCALE,
    height: FRAME_H * SCALE,
    backgroundImage: `url(${SPRITE})`,
    backgroundSize: `${FRAME_W * COLS * SCALE}px ${FRAME_H * ROWS * SCALE}px`,
    backgroundPosition: `-${col * FRAME_W * SCALE}px -${row * FRAME_H * SCALE}px`,
    backgroundRepeat: "no-repeat",
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block fixed bottom-4 right-4 z-40 select-none"
        >
          <div className="relative flex flex-col items-end">
            <AnimatePresence>
              {bubble && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="btn-glass mb-2 px-3.5 py-2 rounded-2xl text-xs whitespace-nowrap flex flex-col items-start gap-1"
                  style={{ color: "#E1E0CC" }}
                >
                  <span>{bubble}</span>
                  <button
                    type="button"
                    onClick={scrollToCaraxes}
                    className="text-[11px] underline underline-offset-2 decoration-[rgba(225,224,204,0.35)] hover:decoration-[#E1E0CC]"
                    style={{ color: "rgba(225,224,204,0.7)" }}
                  >
                    Meet my namesake, Caraxes →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              key={jumpKey}
              type="button"
              onClick={wake}
              aria-label="Wake the dragon"
              title="Poke me"
              className="group relative outline-none focus-visible:ring-2 focus-visible:ring-[#E1E0CC]/40 rounded-xl"
              initial={{ y: 0 }}
              animate={jumpKey && !reduced ? { y: [0, -14, 0, -4, 0] } : { y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              whileTap={{ scale: 0.94 }}
            >
              <AnimatePresence>
                {breathing && (
                  <>
                    <motion.span
                      key={`${jumpKey}-flash`}
                      initial={{ opacity: 0.95, scale: 0.2 }}
                      animate={{ opacity: 0, scale: 2.4 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="absolute left-1/2 top-[22%] w-6 h-6 rounded-full pointer-events-none mix-blend-screen"
                      style={{
                        transform: "translate(-50%, -50%)",
                        background: "radial-gradient(circle, #fffdf0 0%, #ffdf8a 40%, transparent 72%)",
                      }}
                    />
                    {FIRE_PARTICLES.map((p, i) => (
                      <motion.span
                        key={`${jumpKey}-fire-${i}`}
                        initial={{ opacity: 1, x: "-50%", y: "-50%", scale: 0.25, rotate: 0 }}
                        animate={{
                          opacity: 0,
                          x: `calc(-50% + ${p.dx}px)`,
                          y: `calc(-50% + ${p.dy}px)`,
                          scale: 1.4,
                          rotate: p.dx > 0 ? 25 : -25,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.75, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 top-[22%] rounded-full pointer-events-none mix-blend-screen"
                        style={{
                          width: p.size,
                          height: p.size * 1.3,
                          background: FIRE_GRADIENTS[p.hue],
                          filter: "blur(1px)",
                        }}
                      />
                    ))}
                  </>
                )}
              </AnimatePresence>

              {/* Dim and desaturated at rest so it blends with the palette; full colour on hover or when woken. */}
              <div
                className={`transition-[filter,opacity] duration-500 ${
                  awake ? "" : "opacity-70 [filter:saturate(0.25)_brightness(0.85)] group-hover:opacity-100 group-hover:[filter:none]"
                }`}
                style={frameStyle}
              />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
