import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ShootingStars } from "../components/ShootingStars";
import { StarsBackground } from "../components/StarsBackground";

const problems = [
  {
    id: 1,
    title: "Agriculture",
    image: "/images/infrastructure.png",
    description: "Build practical technology that improves farming, food security, and climate resilience.",
    longDescription: "Agriculture is evolving through data, automation, and sustainable practices. This theme invites teams to create solutions that help farmers make better decisions, use resources efficiently, and adapt to changing climate conditions. Projects may explore precision farming, smart irrigation, crop monitoring, soil health, supply-chain support, farm automation, or accessible tools for rural communities.",
    note: "Teams should demonstrate a working prototype or a clear functional proof of concept. Participants are responsible for their own components, laptops, chargers, and other necessary resources. Food and accommodation will be arranged by the organizing committee.",
  },
  {
    id: 2,
    title: "Healthcare",
    image: "/images/ResponsibleAI.png",
    description: "Create accessible, responsible technology that improves healthcare delivery and outcomes.",
    longDescription: "Healthcare innovation should make quality care more accessible, efficient, and human-centered. This theme challenges teams to develop responsible solutions that support patients, caregivers, doctors, and public-health systems. Projects may focus on early screening, remote care, health records, assistive technology, wellness support, hospital operations, medical education, or data-driven prevention.",
    note: "Healthcare projects must clearly communicate their intended users, safety considerations, and limitations. Teams are responsible for their own components, laptops, chargers, and other necessary resources. Food and accommodation will be arranged by the organizing committee.",
  },
  {
    id: 3,
    title: "Smart Cities",
    image: "/images/infrastructure12.png",
    description: "Design connected, sustainable, and inclusive solutions for the cities of tomorrow.",
    longDescription: "Smart cities use technology to make urban life safer, greener, and more connected. This theme invites teams to solve challenges in mobility, energy, public services, waste management, accessibility, and climate resilience. Projects may include intelligent transport, urban safety, clean-energy systems, water monitoring, digital civic services, disaster preparedness, or neighborhood-level data platforms.",
    note: "Teams should explain how their solution benefits citizens and how it could scale beyond a single demonstration. Participants are responsible for their own components, laptops, chargers, and other necessary resources. Food and accommodation will be arranged by the organizing committee.",
  },
  {
    id: 4,
    title: "Education",
    image: "/images/VLSI.png",
    description: "Build inclusive learning tools that make education more engaging, effective, and accessible.",
    longDescription: "Education technology can help every learner access better resources and more personalized support. This theme challenges teams to rethink how people learn, teach, practice skills, and measure progress. Projects may explore adaptive learning, regional-language content, assistive tools, classroom collaboration, practical skill development, assessment, or access to learning resources in underserved communities.",
    note: "Projects should identify the learners they serve and demonstrate a working prototype or clear proof of concept. Participants are responsible for their own components, laptops, chargers, and other necessary resources. Food and accommodation will be arranged by the organizing committee.",
  },
];

export default function Themes() {
  const [selectedId, setSelectedId] = useState(null);
  const cardsRef = useRef(null);
  const detailRef = useRef(null);
  const sectionRef = useRef(null);
  const selectedProblem = problems.find((problem) => problem.id === selectedId);

  useEffect(() => {
    if (!selectedId || !detailRef.current) return;

    requestAnimationFrame(() => {
      const rect = detailRef.current.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top - 100, behavior: "smooth" });
    });
  }, [selectedId]);

  const closeDetails = () => {
    setSelectedId(null);
    const sectionTop = sectionRef.current?.getBoundingClientRect().top + window.scrollY || 0;
    window.scrollTo({ top: sectionTop, behavior: "smooth" });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        selectedId &&
        detailRef.current &&
        !detailRef.current.contains(event.target) &&
        cardsRef.current &&
        !cardsRef.current.contains(event.target)
      ) {
        closeDetails();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedId]);

  return (
    <>
      <Header />
      <section ref={sectionRef} className="relative py-26 bg-neutral-950 overflow-hidden">
        <StarsBackground />
        <ShootingStars />
        <div className="container mx-auto px-6 relative z-10">
          <div className="relative z-10 max-w-4xl mx-auto text-center mb-6">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Themes</h2>
            <p className="text-2xl text-slate-300">
              Choose one <span className="text-blue-400 font-semibold">theme</span> and define your own
              <span className="text-blue-400 font-semibold"> real-world problem</span> that aligns with it.
            </p>
          </div>

          <div ref={cardsRef} className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto mb-20">
            {problems.map((problem) => (
              <motion.div
                key={problem.id}
                className={`w-full sm:w-[48%] lg:w-[31%] max-w-sm group relative h-[420px] rounded-2xl overflow-hidden border-2 transition-all duration-500 ${selectedId === problem.id ? "border-blue-400 shadow-[0_0_40px_rgba(96,165,250,0.45)] scale-[1.03]" : "border-white/30 hover:border-blue-400/70 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)]"}`}
                whileHover={{ scale: selectedId === problem.id ? 1.03 : 1.04 }}
              >
                <img src={problem.image} alt={problem.title} className="absolute inset-0 w-full h-full object-cover brightness-90 transition-transform duration-700 group-hover:scale-105 group-hover:brightness-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col gap-4">
                  <h3 className="text-2xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">{problem.title}</h3>
                  <button onClick={() => setSelectedId(problem.id)} className="relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-semibold text-white border border-blue-400/60 rounded-lg group">
                    <span className="absolute inset-0 w-full h-full bg-blue-400/10 opacity-0 group-hover:opacity-100 transition duration-300" />
                    <span className="absolute inset-0 w-0 bg-blue-400/30 transition-all duration-500 group-hover:w-full" />
                    <span className="relative z-10 tracking-wide">View Details -&gt;</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <AnimatePresence>
            {selectedProblem && (
              <motion.div ref={detailRef} initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.45, ease: "easeOut" }} className="max-w-4xl mx-auto rounded-2xl overflow-hidden mb-24 relative border-2 border-blue-400/80 shadow-[0_0_35px_rgba(96,165,250,0.25)]">
                <button onClick={closeDetails} className="absolute top-6 right-6 z-20 text-white/80 hover:text-blue-300 bg-black/40 hover:bg-transparent p-3 rounded-full transition-all duration-300" aria-label="Close">
                  <X size={28} />
                </button>
                <div className="p-10 md:p-14 pt-20">
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">{selectedProblem.title}</h2>
                  <p className="text-gray-200 text-lg md:text-xl leading-relaxed whitespace-pre-line">{selectedProblem.longDescription}</p>
                  <p className="text-blue-300 text-lg md:text-xl leading-relaxed mt-6">{selectedProblem.note}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      <Footer />
    </>
  );
}
