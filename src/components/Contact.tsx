import { motion } from "motion/react";
import { DATA } from "@/src/constants/data";
import { Mail, Phone, MapPin, Send, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="mono-label mb-6 block">Get in Touch</span>
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 leading-[0.9]">
                Let's <span className="text-primary">Connect</span> and build something <span className="text-muted-foreground">amazing</span>.
              </h3>
              
              <div className="space-y-10 mt-16">
                {[
                  { icon: Mail, label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
                  { icon: Phone, label: "Phone", value: DATA.phone, href: `tel:${DATA.phone}` },
                  { icon: MapPin, label: "Location", value: DATA.location, href: "#" }
                ].map((item, idx) => (
                  <motion.a 
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (idx * 0.1) }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="p-5 bg-secondary border border-border rounded-2xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">{item.label}</span>
                      <p className="text-xl font-bold group-hover:text-primary transition-colors">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="flex gap-4 mt-16">
                <Button nativeButton={false} render={<a href={DATA.github} target="_blank" rel="noreferrer"><Github className="h-6 w-6" /></a>} size="icon" className="rounded-full h-14 w-14 bg-secondary border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-all" />
                <Button nativeButton={false} render={<a href={DATA.linkedin} target="_blank" rel="noreferrer"><Linkedin className="h-6 w-6" /></a>} size="icon" className="rounded-full h-14 w-14 bg-secondary border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-all" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="p-10 md:p-12 rounded-[3rem] border border-border bg-card shadow-2xl shadow-black/20"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                    <Input 
                      placeholder="Your Name" 
                      className="bg-background/50 border-border h-14 rounded-2xl focus:ring-primary/20 focus:border-primary text-lg" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                    <Input 
                      type="email" 
                      placeholder="Your Email" 
                      className="bg-background/50 border-border h-14 rounded-2xl focus:ring-primary/20 focus:border-primary text-lg" 
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                  <Textarea 
                    placeholder="Tell me about your project..." 
                    className="bg-background/50 border-border min-h-[150px] rounded-2xl focus:ring-primary/20 focus:border-primary text-lg resize-none p-6" 
                  />
                </div>

                <Button className="w-full h-16 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-bold uppercase tracking-widest shadow-xl shadow-primary/20 group">
                  Send Message
                  <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
