import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useCallback } from "react";

const testimonials = [
  {
    name: "Vikram Singh",
    story: "Lost 15kg in 4 months. The trainers here don't just teach you exercises; they change your entire lifestyle and mindset. Incredible energy.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    story: "As a beginner, I was intimidated by CrossFit. The coaches here made me feel welcome and focused on my form first. Now I'm lifting weights I never imagined possible.",
    rating: 5
  },
  {
    name: "Rahul Desai",
    story: "The best equipment in Delhi, hands down. The community vibe keeps you coming back even on the days you want to skip. Best investment in myself.",
    rating: 5
  },
  {
    name: "Anjali Patel",
    story: "I joined for the weight loss program, but stayed for the strength I gained. The Glorious Gym is a true family.",
    rating: 5
  },
  {
    name: "Karan Verma",
    story: "Premium facility with a raw, hardcore atmosphere. They push you to your absolute limits safely.",
    rating: 5
  }
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000, stopOnInteraction: false })]);

  return (
    <section id="reviews" className="py-24 bg-[#161616] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Success Stories</span>
            </div>
            <h2 className="text-5xl font-heading text-white">MEMBER <span className="text-primary">REVIEWS</span></h2>
          </div>
          
          <div className="flex items-center gap-8 border-l border-white/10 pl-8">
            <div>
              <div className="text-3xl font-stats font-bold text-white">1842<span className="text-primary">+</span></div>
              <div className="text-xs font-subheading text-muted-foreground uppercase tracking-widest mt-1">Total Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-stats font-bold text-white flex items-center">4.9<Star className="w-5 h-5 text-yellow-500 fill-yellow-500 ml-1" /></div>
              <div className="text-xs font-subheading text-muted-foreground uppercase tracking-widest mt-1">Average Rating</div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6">
                <div className="bg-[#1F1F1F]/60 backdrop-blur-md border border-white/10 p-8 rounded-lg h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  
                  <p className="text-white/80 font-body text-lg italic leading-relaxed flex-grow mb-8">
                    "{testimonial.story}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center text-primary font-heading text-xl">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-heading tracking-wide text-lg">{testimonial.name}</h4>
                      <span className="text-xs text-primary font-subheading uppercase tracking-wider">Verified Member</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
