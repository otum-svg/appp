import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What are your operating hours?",
    a: "We are open Monday to Saturday from 5:00 AM to 11:00 PM, and Sundays from 6:00 AM to 10:00 PM."
  },
  {
    q: "Do I get a free trial before joining?",
    a: "Yes! We offer a 7-day free trial for all local residents. You get full access to the facility and group classes."
  },
  {
    q: "Are personal trainers included in the membership?",
    a: "Basic and Standard memberships include general floor guidance. Dedicated 1-on-1 Personal Training requires an additional fee or our Premium membership."
  },
  {
    q: "What should I bring for my first workout?",
    a: "Bring a water bottle, a sweat towel, indoor gym shoes, and comfortable workout attire. We provide everything else."
  },
  {
    q: "Is CrossFit suitable for beginners?",
    a: "Absolutely. Our CrossFit classes are infinitely scalable. Coaches will modify movements and loads to match your current fitness level."
  },
  {
    q: "Do you offer diet and nutrition plans?",
    a: "Yes, our certified nutritionists provide custom diet plans. This is included in our Standard and Premium memberships."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-[#0B0B0B]">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-[2px] w-8 bg-primary"></div>
            <span className="text-primary font-subheading uppercase tracking-widest text-sm">Find Answers</span>
            <div className="h-[2px] w-8 bg-primary"></div>
          </div>
          <h2 className="text-5xl font-heading text-white">FREQUENTLY ASKED <span className="text-primary">QUESTIONS</span></h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem 
                key={idx} 
                value={`item-${idx}`}
                className="bg-[#161616] border border-white/10 rounded-sm px-6 data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-white hover:text-primary hover:no-underline font-subheading text-left py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
