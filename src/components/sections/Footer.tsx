import { ArrowUp, Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="text-3xl font-heading text-primary flex items-center gap-2 tracking-wider mb-6">
              <span className="text-white">THE</span> GLORIOUS
            </a>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
              Transforming ordinary people into their strongest selves. New Delhi's elite training facility designed for raw power and prestige.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#161616] flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading tracking-wider text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3 font-body text-sm">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#membership" className="text-muted-foreground hover:text-primary transition-colors">Pricing Plans</a></li>
              <li><a href="#gallery" className="text-muted-foreground hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#reviews" className="text-muted-foreground hover:text-primary transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-heading tracking-wider text-xl mb-6">Programs</h4>
            <ul className="space-y-3 font-body text-sm">
              <li><a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">CrossFit Training</a></li>
              <li><a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">Strength & Conditioning</a></li>
              <li><a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">Weight Loss</a></li>
              <li><a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">Personal Training</a></li>
              <li><a href="#programs" className="text-muted-foreground hover:text-primary transition-colors">Yoga & Mobility</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-heading tracking-wider text-xl mb-6">Newsletter</h4>
            <p className="text-muted-foreground font-body text-sm mb-4">
              Subscribe to get fitness tips, nutrition advice, and special offers.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address"
                className="bg-[#161616] border border-white/10 px-4 py-2 font-body text-sm text-white w-full focus:outline-none focus:border-primary rounded-l-sm"
              />
              <button className="bg-primary text-white px-4 py-2 font-subheading text-sm uppercase tracking-wider rounded-r-sm hover:bg-primary/90 transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-white/40 font-body text-xs">
            &copy; 2024 The Glorious Gym. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-white/40 font-body text-xs">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,77,0,0.4)] hover:bg-white hover:text-primary transition-colors z-50 group"
          >
            <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
