import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroProps {
  onOpenJoinModal: () => void;
}

export function Hero({ onOpenJoinModal }: HeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-primary z-[60] origin-left"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src="/images/hero.png" 
          alt="Gym Hero" 
          className="w-full h-full object-cover object-center opacity-60"
        />
        
        {/* Animated Particles */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full blur-[1px]"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: Math.random() * 0.5 + 0.1
              }}
              animate={{
                y: [null, Math.random() * -200],
                opacity: [null, 0]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Premium Fitness Center</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading text-white leading-[0.9] tracking-wider mb-6">
              BUILD YOUR <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FF8C00]">STRONGEST</span> SELF
            </h1>
            
            <p className="text-muted-foreground font-body text-lg md:text-xl mb-10 max-w-xl">
              Transform your body, build raw strength, and gain unbreakable confidence in New Delhi's most elite training facility.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <button
                onClick={onOpenJoinModal}
                data-testid="button-join-now-hero"
                className="bg-primary hover:bg-primary/90 text-white font-subheading px-8 py-4 rounded-sm uppercase tracking-wider flex items-center gap-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,77,0,0.5)]"
              >
                Join Now <ArrowRight size={20} />
              </button>
              <button
                onClick={onOpenJoinModal}
                data-testid="button-free-trial-hero"
                className="border border-white/20 hover:border-primary text-white hover:text-primary font-subheading px-8 py-4 rounded-sm uppercase tracking-wider transition-all duration-300 hover:bg-primary/10"
              >
                Free Trial
              </button>
              <button className="text-white hover:text-primary font-subheading px-6 py-4 flex items-center gap-3 uppercase tracking-wider transition-colors">
                <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center bg-white/5 backdrop-blur-sm group-hover:border-primary">
                  <Play size={16} className="ml-1" />
                </div>
                Watch Video
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-4xl font-stats font-bold text-white mb-1">1842<span className="text-primary">+</span></div>
                <div className="text-sm font-subheading text-muted-foreground uppercase tracking-wider">Happy Members</div>
              </div>
              <div>
                <div className="text-4xl font-stats font-bold text-white mb-1 flex items-center">4.9<Star className="w-6 h-6 text-yellow-500 fill-yellow-500 ml-1" /></div>
                <div className="text-sm font-subheading text-muted-foreground uppercase tracking-wider">Rating</div>
              </div>
              <div>
                <div className="text-4xl font-stats font-bold text-white mb-1">10<span className="text-primary">+</span></div>
                <div className="text-sm font-subheading text-muted-foreground uppercase tracking-wider">Pro Trainers</div>
              </div>
              <div>
                <div className="text-4xl font-stats font-bold text-white mb-1">7<span className="text-primary"></span></div>
                <div className="text-sm font-subheading text-muted-foreground uppercase tracking-wider">Days Free Trial</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
