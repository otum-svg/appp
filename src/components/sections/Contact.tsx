import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: FormValues) => {
    setServerError("");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json() as { success: boolean; error?: string };
      if (!res.ok || !json.success) {
        setServerError(json.error ?? "Failed to send message. Please try again.");
        return;
      }
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#161616]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Contact Info */}
          <div className="lg:w-5/12">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[2px] w-8 bg-primary"></div>
              <span className="text-primary font-subheading uppercase tracking-widest text-sm">Get In Touch</span>
            </div>
            <h2 className="text-5xl font-heading text-white mb-8">CONTACT <span className="text-primary">US</span></h2>
            
            <p className="text-muted-foreground font-body mb-10">
              Ready to start your journey? Visit our facility, call us, or drop a message. Our team is ready to assist you in achieving your fitness goals.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-[#1F1F1F] rounded-full flex items-center justify-center shrink-0 border border-white/5 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading tracking-wider text-xl mb-1">Location</h4>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    Hari Enclave, A-157, Kirari Suleman Nagar Village,<br />
                    Sultanpuri, New Delhi, Delhi - 110086
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-[#1F1F1F] rounded-full flex items-center justify-center shrink-0 border border-white/5 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading tracking-wider text-xl mb-1">Phone Number</h4>
                  <p className="text-muted-foreground font-body text-sm">09212055456</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-[#1F1F1F] rounded-full flex items-center justify-center shrink-0 border border-white/5 text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-heading tracking-wider text-xl mb-1">Working Hours</h4>
                  <p className="text-muted-foreground font-body text-sm">Mon-Sat: 5:00 AM - 11:00 PM</p>
                  <p className="text-muted-foreground font-body text-sm">Sunday: 6:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-7/12">
            <div className="bg-[#1F1F1F] border border-white/5 p-8 rounded-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] pointer-events-none"></div>
              
              <h3 className="text-2xl font-heading text-white tracking-wide mb-6">SEND A MESSAGE</h3>
              
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-green-500/10 border border-green-500/20 text-green-500 p-6 rounded-sm text-center font-subheading flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                    <Send size={24} className="text-green-500 ml-1" />
                  </div>
                  Message sent! We will get back to you shortly.
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <input 
                        {...register("name")}
                        data-testid="input-name"
                        className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body placeholder:text-white/30"
                        placeholder="Your Name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1 font-body">{errors.name.message}</p>}
                    </div>
                    <div>
                      <input 
                        {...register("phone")}
                        data-testid="input-phone"
                        className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body placeholder:text-white/30"
                        placeholder="Phone Number"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1 font-body">{errors.phone.message}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <input 
                      {...register("email")}
                      data-testid="input-email"
                      className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body placeholder:text-white/30"
                      placeholder="Email Address"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1 font-body">{errors.email.message}</p>}
                  </div>

                  <div>
                    <textarea 
                      {...register("message")}
                      data-testid="input-message"
                      rows={5}
                      className="w-full bg-[#0B0B0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors font-body resize-none placeholder:text-white/30"
                      placeholder="Your Message..."
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-1 font-body">{errors.message.message}</p>}
                  </div>

                  {serverError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-sm font-body text-sm">
                      {serverError}
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="button-submit-contact"
                    className="bg-primary hover:bg-primary/90 text-white font-subheading py-4 px-8 rounded-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,77,0,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Submit Message"} 
                    {!isSubmitting && <Send size={18} className="ml-2" />}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Map */}
        <div className="mt-16 w-full h-[400px] border border-white/10 rounded-lg overflow-hidden relative grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.575294326164!2d77.0673322150834!3d28.672433082402123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d046f8828b8cf%3A0x8679cb06001090f4!2sThe%20Glorious%20Gym%20%2F%20CROSSFIT!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="The Glorious Gym Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
