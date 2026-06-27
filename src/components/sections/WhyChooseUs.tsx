import { motion } from "framer-motion";
import { Dumbbell, Users, IndianRupee, Apple, Target, Smile } from "lucide-react";

const reasons = [
  {
    icon: Dumbbell,
    title: "Latest Equipment",
    description: "Train with top-tier, biomechanically advanced machines and free weights imported for peak performance."
  },
  {
    icon: Users,
    title: "Certified Coaches",
    description: "Our elite trainers have years of experience and international certifications to guide your journey."
  },
  {
    icon: IndianRupee,
    title: "Affordable Plans",
    description: "Premium fitness shouldn't break the bank. Flexible memberships designed for every budget."
  },
  {
    icon: Apple,
    title: "Nutrition Support",
    description: "Custom diet plans tailored to your specific goals, from fat loss to muscle hypertrophy."
  },
  {
    icon: Target,
    title: "CrossFit Training",
    description: "High-intensity functional movements to build stamina, endurance, and explosive strength."
  },
  {
    icon: Smile,
    title: "Friendly Environment",
    description: "A community-driven atmosphere where everyone supports each other to become their best."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#161616]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[2px] w-8 bg-primary"></div>
            <span className="text-primary font-subheading uppercase tracking-widest text-sm">Our Advantage</span>
            <div className="h-[2px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-5xl font-heading text-white">WHY CHOOSE <span className="text-primary">US</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#1F1F1F] border border-white/5 p-8 rounded-lg group hover:border-primary/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="w-14 h-14 bg-[#0B0B0B] rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <reason.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-heading text-white tracking-wide mb-3">{reason.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
