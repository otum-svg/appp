import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "999",
    features: [
      "Access to Gym Equipment",
      "Free Weights Area",
      "Locker Room Access",
      "1 Group Class per week",
      "Basic Fitness Assessment"
    ],
    recommended: false
  },
  {
    name: "Standard",
    price: "1,799",
    features: [
      "Everything in Basic",
      "Unlimited Group Classes",
      "CrossFit Area Access",
      "Custom Diet Plan",
      "Monthly Body Composition",
      "Free Gym T-Shirt"
    ],
    recommended: true
  },
  {
    name: "Premium",
    price: "2,999",
    features: [
      "Everything in Standard",
      "2 Personal Training Sessions/mo",
      "Sauna & Spa Access",
      "Nutrition Supplement Discount",
      "Dedicated Locker",
      "Guest Pass (2/month)"
    ],
    recommended: false
  }
];

export function Membership() {
  return (
    <section id="membership" className="py-24 bg-[#161616] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[2px] w-8 bg-primary"></div>
            <span className="text-primary font-subheading uppercase tracking-widest text-sm">Pricing</span>
            <div className="h-[2px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-5xl font-heading text-white">MEMBERSHIP <span className="text-primary">PLANS</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative bg-[#1F1F1F] rounded-lg p-8 flex flex-col transition-all duration-300 ${
                plan.recommended 
                  ? "border-2 border-[#FFD700] shadow-[0_0_30px_rgba(255,215,0,0.15)] transform md:-translate-y-4" 
                  : "border border-white/5 hover:border-primary/50"
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black font-subheading text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-heading text-white tracking-wide mb-2 text-center">{plan.name}</h3>
              <div className="text-center mb-8 pb-8 border-b border-white/10">
                <span className="text-lg text-muted-foreground font-subheading">₹</span>
                <span className="text-5xl font-stats font-bold text-white mx-1">{plan.price}</span>
                <span className="text-muted-foreground font-body">/mo</span>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 shrink-0 ${plan.recommended ? "text-[#FFD700]" : "text-primary"}`} />
                    <span className="text-white/80 font-body text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 rounded-sm font-subheading uppercase tracking-wider transition-all duration-300 ${
                plan.recommended
                  ? "bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-black hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]"
                  : "bg-primary text-white hover:shadow-[0_0_20px_rgba(255,77,0,0.4)]"
              }`}>
                Join Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
