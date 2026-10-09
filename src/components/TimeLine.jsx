import { motion } from "framer-motion";
import { StarsBackground } from "./StarsBackground";
import { ShootingStars } from "./ShootingStars";

const roadmap = [
  {
    phase: "01",
    label: "Before the event",
    title: "Registration",
    text: "Register your team and confirm your participation. You do not need to submit an idea, abstract, or PPT in advance.",
  },
  {
    phase: "02",
    label: "Challenge reveal",
    title: "Hackathon Day",
    text: "The hackathon problem statement will be announced on the day. Choose your approach and get ready to build.",
  },
  {
    phase: "03",
    label: "Create your solution",
    title: "Build & Mentorship",
    text: "Work with your team to develop a solution during the challenge, with mentors available to guide your progress.",
  },
  {
    phase: "04",
    label: "Take the stage",
    title: "Final Pitch",
    text: "Present the solution you built during the hackathon to the judges and explain its impact.",
  },
  {
    phase: "05",
    label: "Make it count",
    title: "Results",
    text: "The strongest teams are awarded and recognized for their innovation and real-world potential.",
  },
];

export default function TimeLine() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24">
      <div className="absolute inset-0 pointer-events-none">
        <StarsBackground />
        <ShootingStars />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">The roadmap</p>
          <h2 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            From challenge
            <span className="block text-blue-400">to impact.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
            Register your team, discover the challenge on hackathon day, and take your solution from build to final results.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-blue-400/80 via-blue-500/35 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-0">
            {roadmap.map((item, index) => (
              <motion.article
                key={item.phase}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="relative grid grid-cols-[40px_1fr] gap-5 md:min-h-[190px] md:grid-cols-2 md:gap-20"
              >
                <div className="absolute left-0 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/80 bg-slate-950 text-xs font-bold text-blue-300 shadow-[0_0_22px_rgba(96,165,250,0.35)] md:left-1/2 md:-translate-x-1/2">
                  {item.phase}
                </div>

                <div className={`${index % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2 md:row-start-1"} col-start-2 pb-10 md:pb-16`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300/75">{item.label}</p>
                  <h3 className="mt-2 text-3xl font-bold text-white md:text-4xl">{item.title}</h3>
                  <p className={`mt-4 max-w-md text-base leading-relaxed text-white/60 ${index % 2 === 0 ? "md:ml-auto" : ""}`}>
                    {item.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
