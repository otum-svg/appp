import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook } from "lucide-react";

const trainers = [
  {
    name: "Arjun Rajput",
    specialty: "Head Coach / CrossFit",
    experience: "10 Years",
    image: "/images/trainer-1.png"
  },
  {
    name: "Naina Kapoor",
    specialty: "Strength & Conditioning",
    experience: "7 Years",
    image: "/images/trainer-2.png"
  },
  {
    name: "Kabir Singh",
    specialty: "Bodybuilding / Hypertrophy",
    experience: "12 Years",
    image: "/images/trainer-3.png"
  },
  {
    name: "Riya Sen",
    specialty: "Yoga & Mobility",
    experience: "6 Years",
    image: "/images/trainer-4.png"
  }
];

export function Trainers() {
  return (
    <section className="py-24 bg-[#161616]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[2px] w-8 bg-primary"></div>
            <span className="text-primary font-subheading uppercase tracking-widest text-sm">Expert Coaches</span>
            <div className="h-[2px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-5xl font-heading text-white">MEET YOUR <span className="text-primary">TRAINERS</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-[#1F1F1F] rounded-lg overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,77,0,0.15)]"
            >
              <div className="aspect-square overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F] via-transparent to-transparent z-10 h-full"></div>
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Socials slide up on hover */}
                <div className="absolute bottom-4 left-0 w-full flex justify-center gap-3 z-20 translate-y-12 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors">
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
              
              <div className="p-6 text-center relative z-20 bg-[#1F1F1F]">
                <h3 className="text-2xl font-heading text-white tracking-wide mb-1">{trainer.name}</h3>
                <p className="text-primary font-subheading text-sm uppercase tracking-wider mb-2">{trainer.specialty}</p>
                <p className="text-muted-foreground font-body text-sm">Experience: {trainer.experience}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
