"use client";

import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import { Suspense } from "react";
import { useAtom } from "jotai";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { Experience } from "@/components/3d/Experience";
import { pageAtom } from "@/store/bookStore";
import { pages } from "@/components/3d/Book";
import BottomBar from "@/components/ui/BottomBar";
import { PROJECTS } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// Smooth Camera Controller
const SceneRig = () => {
  const [page] = useAtom(pageAtom);

  useFrame((state, delta) => {
    let targetX = 0; // Base camera centered
    if (page > 0 && page < pages.length - 1) {
      const isEven = (page - 1) % 2 === 0;
      // If even, text is left, so camera moves left (-1.1) to push the book to the right.
      // If odd, text is right, so camera moves right (1.1) to push the book to the left.
      targetX = isEven ? -1.1 : 1.1;
    }
    easing.damp3(state.camera.position, [targetX, 1, 4], 0.4, delta);
  });

  return null;
};

// UI Overlay Component
const BookUI = () => {
  const [page] = useAtom(pageAtom);
  const project = page > 0 && page <= PROJECTS.length ? PROJECTS[page - 1] : null;
  const isEven = project ? ((page - 1) % 2 === 0) : true;

  return (
    <div className={`absolute inset-0 pointer-events-none z-10 flex flex-col py-20 px-4 md:px-12 lg:px-24 justify-center ${project && !isEven ? "items-end" : "items-start"
      }`}>
      <AnimatePresence mode="wait">
        {project ? (
          <motion.div
            key={`proj-${project.id}`}
            className="pointer-events-auto max-w-sm md:max-w-[500px] w-full z-20 flex flex-col"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, x: !isEven ? 50 : -50 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
            }}
          >
            {/* Top Label */}
            <motion.div
              className={`flex items-center gap-4 mb-6 ${!isEven && "justify-end"}`}
              variants={{
                hidden: { opacity: 0, x: !isEven ? 30 : -30 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
              }}
            >
              <span className="px-3 py-1 border-2 border-brand-blue text-brand-blue font-mono font-bold text-xs md:text-sm uppercase tracking-widest bg-brand-yellow">
                Ref: {String(project.id).padStart(3, '0')}
              </span>
              <span className="font-mono text-brand-blue/70 font-semibold text-xs md:text-sm uppercase tracking-widest">
                {project.category}
              </span>
            </motion.div>

            {/* Dynamic Staggered Title */}
            <motion.h2
              className={`flex flex-wrap text-5xl md:text-6xl lg:text-7xl font-sans font-black text-brand-blue uppercase tracking-tight leading-[0.9] mb-8 drop-shadow-sm ${!isEven && "justify-end text-right"}`}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.03, delayChildren: 0.02 } }
              }}
            >
              {project.title.split("").map((char, i) => (
                <span key={i} className="overflow-hidden inline-block">
                  <motion.span
                    className="inline-block origin-bottom transition-transform hover:scale-110 cursor-default"
                    variants={{
                      hidden: { y: "120%", rotate: 8, opacity: 0 },
                      visible: {
                        y: "0%",
                        rotate: 0,
                        opacity: 1,
                        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                      }
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <motion.div
                className={`flex flex-wrap gap-1.5 mb-4 ${!isEven && "justify-end"}`}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } }
                }}
              >
                {project.highlights.map((item) => (
                  <span
                    key={item}
                    className="border border-brand-blue bg-brand-yellow/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-brand-blue"
                  >
                    {item}
                  </span>
                ))}
              </motion.div>
            )}

            {/* Description */}
            <motion.p
              className={`font-sans text-lg md:text-xl text-brand-blue/80 font-medium leading-relaxed mb-8 ${!isEven && "text-right"}`}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
              }}
            >
              {project.description}
            </motion.p>

            {/* Tags */}
            <motion.div
              className={`flex flex-wrap gap-2 mb-10 ${!isEven && "justify-end"}`}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } }
              }}
            >
              {project.tags.map((tag) => (
                <motion.span
                  key={tag}
                  className="font-mono text-xs md:text-sm text-brand-white bg-brand-blue px-3 py-1.5 uppercase font-medium"
                  variants={{
                    hidden: { opacity: 0, scale: 0.7, y: 10 },
                    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 20 } }
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Button & Secondary Links */}
            <div className={`flex flex-wrap items-center gap-3 ${!isEven && "justify-end"}`}>
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center w-fit"
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.9 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 400, damping: 20 } }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="absolute inset-0 bg-brand-blue translate-y-1 translate-x-1" />
                  <div className="relative border-2 border-brand-blue bg-brand-yellow px-7 py-3.5 font-mono font-black text-sm text-brand-blue uppercase tracking-widest flex items-center gap-3">
                    <span>
                      {project.demo.includes("chromewebstore.google.com")
                        ? "Chrome Web Store"
                        : "View Project"}
                    </span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </div>
                </motion.a>
              )}

              {project.links?.filter((link) => link.url !== project.demo).map((link) =>
                link.private ? (
                  <span
                    key={link.label}
                    className="border-2 border-brand-blue/40 bg-brand-white/80 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-blue/65"
                  >
                    {link.label}
                  </span>
                ) : (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-brand-blue bg-brand-white px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-brand-blue transition-transform hover:-translate-y-0.5"
                  >
                    {link.label} ↗
                  </a>
                )
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={page === 0 ? "cover" : "back-cover"}
            className={`absolute top-16 md:top-24 z-20 flex flex-col ${page === 0
              ? "left-6 md:left-12 lg:left-24 items-start text-left"
              : "right-6 md:right-12 lg:right-24 items-end text-right"
              }`}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }
            }}
          >
            {/* Top Label */}
            <motion.div
              className={`flex items-center gap-4 mb-4 ${page !== 0 && "justify-end"}`}
              variants={{
                hidden: { opacity: 0, x: page === 0 ? -30 : 30 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
              }}
            >
              <span className="px-3 py-1 border-2 border-brand-blue text-brand-blue font-mono font-bold text-xs uppercase tracking-widest bg-brand-yellow">
                {page === 0 ? "START HERE" : "THAT'S ALL"}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              className={`flex flex-wrap text-5xl md:text-6xl lg:text-[7rem] font-sans font-black text-brand-blue tracking-widest uppercase mb-6 leading-none drop-shadow-sm ${page === 0 ? "justify-start" : "justify-end"
                }`}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.03, delayChildren: 0.02 } }
              }}
            >
              {(page === 0 ? "PROJECTS" : "THE END").split("").map((char, i) => (
                <span key={i} className="overflow-hidden inline-block">
                  <motion.span
                    className="inline-block origin-bottom transition-transform hover:scale-110 cursor-default"
                    variants={{
                      hidden: { y: "120%", rotate: 8, opacity: 0 },
                      visible: {
                        y: "0%",
                        rotate: 0,
                        opacity: 1,
                        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                      }
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            {/* Description & Call to Action */}
            <motion.div
              className={`w-full max-w-[280px] md:max-w-[400px] text-brand-blue/80 font-medium text-sm md:text-base leading-relaxed space-y-4 ${page !== 0 && "text-right"
                }`}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", delay: 0.1 } }
              }}
            >
              {page === 0 ? (
                <>
                  <p>
                    Welcome to my interactive 3D showcase. Discover my journey through full-stack development, creative coding, and UI/UX engineering.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    You&apos;ve reached the end of my 3D portfolio showcase.
                    Continue into the project archive to explore the complete
                    collection.
                  </p>
                  <Link
                    className="group pointer-events-auto mt-6 inline-flex w-fit items-center gap-3 border-2 border-brand-blue bg-brand-yellow px-5 py-3 font-mono text-xs font-black uppercase tracking-widest text-brand-blue shadow-[5px_5px_0_#238CFF] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue md:text-sm"
                    href="/showcase"
                  >
                    Explore all work
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 12h14M14 7l5 5-5 5"
                        stroke="currentColor"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        strokeWidth="2"
                      />
                    </svg>
                  </Link>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function BookSection() {
  const [page] = useAtom(pageAtom);

  const project = page > 0 && page <= PROJECTS.length ? PROJECTS[page - 1] : null;
  const isEven = project ? ((page - 1) % 2 === 0) : true;
  const bgClass = project ? (isEven ? "bg-paper" : "bg-brand-white") : "bg-paper";

  return (
    <section id="book-section" className={`relative w-full min-h-[910px] ${bgClass} transition-colors duration-500 overflow-hidden flex items-center justify-center border-t-8 border-b-8 border-brand-yellow py-20 px-4 md:px-12 lg:px-24 hidden md:block`}>
      {/* Decorative Index Background */}
      {project && (
        <div className={`absolute top-10 ${isEven ? 'left-10 md:left-20' : 'right-10 md:right-20'} md:top-20 text-[10rem] md:text-[20rem] font-black font-sans text-brand-blue/5 leading-none pointer-events-none select-none z-0 transition-all duration-500`}>
          {String(page).padStart(2, "0")}
        </div>
      )}

      {/* Dot Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle, #0A2463 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Horizontal Ruled Lines */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 79px, #0A2463 79px, #0A2463 80px)",
        }}
      />

      {/* Corner Bracket Decorations */}
      <div className="absolute top-6 left-6 md:top-12 md:left-12 w-16 h-16 md:w-24 md:h-24 border-t-2 border-l-2 border-brand-blue/10 pointer-events-none z-0" />
      <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-16 h-16 md:w-24 md:h-24 border-b-2 border-r-2 border-brand-blue/10 pointer-events-none z-0" />
      <BookUI />
      {/* We need Loader to be outside canvas or sibling */}
      <div className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
        <Canvas
          shadows
          camera={{
            position: [0, 1, 4],
            fov: 45,
          }}
        >
          <SceneRig />
          <group position-y={0}>
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </group>
        </Canvas>
      </div>
      <Loader />
      <BottomBar />
    </section>
  );
}
