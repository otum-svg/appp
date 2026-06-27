import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const programs = [
  {
    title: "CrossFit",
    image: "/images/program-crossfit.png",
    description: "High-intensity functional training to maximize overall fitness and endurance."
  },
  {
    title: "Strength Training",
    image: "/images/program-strength.png",
    description: "Build raw power and muscle mass with heavy compound lifts."
  },
  {
    title: "Weight Loss",
    image: "/images/gallery-1.png",
    description: "Targeted cardio and HIIT routines designed to burn fat rapidly."
  },
  {
    title: "Bodybuilding",
    image: "/images/program-bodybuilding.png",
    description: "Hypertrophy-focused workouts for aesthetic muscle growth and symmetry."
  },
  {
    title: "Cardio Zone",
    image: "/images/program-cardio.png",
    description: "Improve heart health and stamina with our premium cardio equipment."
  },
  {
    title: "Personal Training",
    image: "/images/program-pt.png",
    description: "1-on-1 coaching for personalized plans, accountability, and perfect form."
  },
  {
    title: "Yoga & Mobility",
    image: "/images/program-yoga.png",
    description: "Enhance flexibility, core strength, and mental focus."
  },
  {
    title: "Functional Fitness",
    image: "/images/program-functional.png",
    description: "Train for everyday life with dynamic, multi-planar movements."
  }
];

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-[#0B0B0B]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Our Classes</span>
            </div>
            <h2 className="text-5xl font-heading text-white">TRAINING <span className="text-primary">PROGRAMS</span></h2>
          </div>
          <Link href="/tips" className="text-white hover:text-primary font-subheading uppercase tracking-wider flex items-center gap-2 transition-colors" data-testid="link-view-all-programs">
            View All Programs <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent z-10"></div>
              
              <img 
                src={program.image} 
                alt={program.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              
              <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-heading text-white mb-2 tracking-wide">{program.title}</h3>
                <p className="text-white/70 font-body text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {program.description}
                </p>
                <Link
                  href="/tips"
                  className="flex items-center gap-2 text-primary font-subheading text-sm uppercase tracking-wider"
                  data-testid={`link-learn-more-${idx}`}
                >
                  Learn More <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
