import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function RegistrationProcess() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-neutral-950 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="container mx-auto px-6 text-center"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
          TechXcellence 2026
        </p>
        <h2 className="mb-5 text-5xl font-bold tracking-tight text-white md:text-6xl">
          Registration <span className="text-orange-500">Closed</span>
        </h2>
        <p className="mx-auto max-w-xl text-lg text-white/60">
          Registrations for TechXcellence 2026 are now closed. Thank you for
          your interest, and stay tuned for future events.
        </p>
        <div className="mx-auto mt-8 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-6 py-3 font-semibold text-red-300">
          Registration Closed
        </div>
      </motion.div>
    </section>
  );
}
