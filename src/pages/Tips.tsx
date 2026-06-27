import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Dumbbell, Apple, Droplets, Moon, Heart, Zap, Target, Clock } from "lucide-react";

const tipCategories = [
  {
    icon: Dumbbell,
    title: "Workout Routines",
    color: "#FF4D00",
    tips: [
      "Always warm up for 5–10 minutes before lifting to prevent injury and boost performance.",
      "Follow progressive overload — gradually increase weight, reps, or sets each week to keep making gains.",
      "Compound movements (squats, deadlifts, bench press, pull-ups) should be the foundation of every program.",
      "Train each muscle group 2–3 times per week for optimal growth and recovery.",
      "Rest 48–72 hours between training the same muscle group to allow full recovery.",
      "Track every workout in a log — what gets measured gets improved.",
      "Never sacrifice form for heavier weight. Perfect technique prevents injury and maximizes results.",
    ],
  },
  {
    icon: Apple,
    title: "Diet & Nutrition",
    color: "#FFD700",
    tips: [
      "Consume 1.6–2.2 grams of protein per kg of bodyweight daily to support muscle growth.",
      "Eat whole, minimally processed foods — lean meats, eggs, rice, oats, vegetables, and fruits.",
      "Don't skip breakfast — a protein-rich morning meal sets the tone for the day.",
      "Eat a meal rich in protein and carbs within 1–2 hours after your workout for optimal recovery.",
      "Track calories for at least 2–4 weeks to understand your baseline — knowledge is power.",
      "Healthy fats (avocado, nuts, olive oil) are essential for hormone production and joint health.",
      "Avoid crash diets. A sustainable 300–500 calorie deficit is ideal for fat loss without muscle loss.",
    ],
  },
  {
    icon: Droplets,
    title: "Hydration",
    color: "#00BFFF",
    tips: [
      "Drink at least 3–4 litres of water per day — more if you train intensely or it's hot.",
      "Start every morning with a large glass of water before tea or coffee.",
      "Sip water consistently throughout your workout, not just when you feel thirsty.",
      "Dehydration of just 2% body weight reduces strength and endurance significantly.",
      "Electrolytes (sodium, potassium, magnesium) are crucial during long or sweat-heavy sessions.",
      "Your urine should be pale yellow — dark yellow means you're under-hydrated.",
      "Avoid sugary sports drinks unless you're training for over 90 minutes at high intensity.",
    ],
  },
  {
    icon: Moon,
    title: "Rest & Recovery",
    color: "#9B59B6",
    tips: [
      "Aim for 7–9 hours of quality sleep every night — growth hormone is released during deep sleep.",
      "Take at least 1–2 complete rest days per week. Overtraining leads to injury and burnout.",
      "Foam rolling and stretching post-workout improves flexibility and reduces soreness.",
      "Cold showers or ice baths can reduce inflammation after intense training sessions.",
      "Manage stress — cortisol (the stress hormone) breaks down muscle tissue and stores fat.",
      "Active recovery (light walks, yoga, swimming) on rest days promotes blood flow without strain.",
    ],
  },
  {
    icon: Heart,
    title: "Cardio & Endurance",
    color: "#FF4D00",
    tips: [
      "Combine HIIT (High Intensity Interval Training) and steady-state cardio for the best results.",
      "Do 150–300 minutes of moderate cardio per week for general cardiovascular health.",
      "Morning fasted cardio can be effective for fat burning but is not required — consistency matters more.",
      "Don't neglect cardio even when bulking — it keeps your heart healthy and improves recovery.",
      "HIIT sessions of just 15–20 minutes can be more effective than 45 minutes of slow cardio.",
    ],
  },
  {
    icon: Zap,
    title: "Motivation & Mindset",
    color: "#FFD700",
    tips: [
      "Set SMART goals: Specific, Measurable, Achievable, Relevant, and Time-bound.",
      "Find a workout partner — accountability doubles your chances of showing up.",
      "Focus on progress, not perfection. A bad workout is still better than no workout.",
      "Take progress photos monthly — the scale lies, but photos don't.",
      "Celebrate small wins. Every PR, every skipped junk meal, every extra rep counts.",
      "Your mindset is your biggest muscle. Train it to embrace discomfort and stay consistent.",
    ],
  },
  {
    icon: Target,
    title: "Supplements (Basics)",
    color: "#FF4D00",
    tips: [
      "Creatine monohydrate is the most studied and effective supplement for strength and muscle. Take 3–5g daily.",
      "Whey protein is a convenient way to hit your daily protein targets — not a replacement for whole food.",
      "Vitamin D3 + K2 is essential, especially if you're indoors most of the day.",
      "Caffeine (from coffee or pre-workout) improves strength, endurance, and focus during training.",
      "Don't rely on supplements before you nail the basics: training, sleep, nutrition, and hydration.",
    ],
  },
  {
    icon: Clock,
    title: "Gym Etiquette & Safety",
    color: "#FFD700",
    tips: [
      "Always re-rack your weights after use — respect other members and the equipment.",
      "Wipe down machines before and after use.",
      "Ask for a spotter when attempting a heavy new max lift — safety first.",
      "Don't hoard equipment during peak hours. Be efficient and considerate.",
      "If you're unsure about proper form, ask a trainer. Ego lifting causes most injuries.",
      "Leave your phone distractions minimal during sets — focus and efficiency in the gym.",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Tips() {
  return (
    <div className="bg-[#0B0B0B] min-h-screen text-white">
      {/* Header */}
      <div className="relative py-24 overflow-hidden bg-[#0B0B0B] border-b border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-subheading text-sm uppercase tracking-wider mb-10 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary" />
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Expert Knowledge</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-heading text-white leading-[0.9] tracking-wider mb-6">
              FITNESS <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF8C00]">TIPS</span>
            </h1>
            <p className="text-muted-foreground font-body text-lg max-w-2xl">
              Evidence-based guidance from our certified trainers to help you train smarter, eat better, recover faster, and reach your goals.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tips Grid */}
      <div className="container mx-auto px-6 py-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {tipCategories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="bg-[#1F1F1F] border border-white/5 rounded-lg p-8 hover:border-primary/30 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(255,77,0,0.1)]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${category.color}20`, color: category.color }}
                  >
                    <Icon size={24} />
                  </div>
                  <h2
                    className="text-xl font-heading tracking-wider"
                    style={{ color: category.color }}
                  >
                    {category.title}
                  </h2>
                </div>
                <ul className="space-y-3">
                  {category.tips.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm font-body text-muted-foreground leading-relaxed">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: category.color }}
                      />
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center py-16 bg-[#161616] rounded-2xl border border-white/5 relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-primary/8 rounded-full blur-[80px]" />
          </div>
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-heading text-white mb-4 tracking-wider">
              READY TO <span className="text-primary">TRAIN?</span>
            </h3>
            <p className="text-muted-foreground font-body mb-10 max-w-md mx-auto">
              Put these tips into action. Join The Glorious Gym and train with our certified coaches who live by these principles every day.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-subheading px-10 py-4 rounded-sm uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,77,0,0.5)]">
              Start Your Journey <ArrowLeft size={18} className="rotate-180" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
