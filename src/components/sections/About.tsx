import { motion } from "framer-motion";
import { Dumbbell, Users, Target, HeartPulse, Flame, Trophy, Apple, ArrowRight } from "lucide-react";

const features = [
  { icon: Dumbbell, title: "Modern Equipment" },
  { icon: Users, title: "Certified Trainers" },
  { icon: Target, title: "CrossFit Training" },
  { icon: Flame, title: "Strength Training" },
  { icon: HeartPulse, title: "Cardio Zone" },
  { icon: Trophy, title: "Personal Training" },
  { icon: Apple, title: "Nutrition Guidance" },
  { icon: Users, title: "Friendly Environment" }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-[#0B0B0B] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">About Us</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-heading text-white mb-6">
              MORE THAN A GYM,<br/>IT'S A <span className="text-primary">LIFESTYLE</span>
            </h2>
            
            <p className="text-muted-foreground font-body text-lg mb-6">
              The Glorious Gym is New Delhi's premier fitness destination. We believe in raw power, disciplined training, and a supportive community. Whether you're a beginner or a seasoned athlete, we provide the tools, coaching, and atmosphere to help you exceed your limits.
            </p>
            
            <p className="text-muted-foreground font-body text-lg mb-8">
              Our state-of-the-art facility features dedicated zones for CrossFit, powerlifting, bodybuilding, and functional fitness.
            </p>

            <button className="group text-white hover:text-primary font-subheading flex items-center gap-2 uppercase tracking-wider transition-colors">
              Read Our Story 
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5, borderColor: "rgba(255, 77, 0, 0.5)" }}
                  className="bg-[#161616] border border-white/5 rounded-lg p-6 flex flex-col items-center justify-center text-center gap-3 transition-colors hover:bg-[#1A1A1A]"
                >
                  <feature.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-subheading text-white/90">{feature.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
