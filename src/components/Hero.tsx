import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DATA } from "@/src/constants/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              Hi, I'm <span className="text-foreground">{DATA.name}</span>
            </h1>
            <div className="text-3xl md:text-5xl font-bold mb-8">
              <span className="text-primary">Frontend</span>{" "}
              <span className="text-muted-foreground">
                Developer
              </span>
            </div>
            
            <p className="text-lg text-foreground/80 max-w-xl leading-relaxed mb-10">
              {DATA.summary} I specialize in turning ideas into captivating websites that leave a lasting impression.
            </p>

            <div className="flex flex-wrap gap-5">
              <Button nativeButton={false} render={<a href="#contact">Hire Me</a>} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg px-10 h-14 text-lg font-bold shadow-lg shadow-primary/20" />
              <Button nativeButton={false} render={<a href="#contact">Let's Talk</a>} variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-lg px-10 h-14 text-lg font-bold" />
            </div>

            <div className="flex items-center gap-4 mt-12">
              {[
                { icon: Github, href: DATA.github },
                { icon: Linkedin, href: DATA.linkedin }
              ].map((social, idx) => (
                <motion.a 
                  key={idx}
                  href={social.href} 
                  target="_blank" 
                  rel="noreferrer" 
                  whileHover={{ scale: 1.1, color: "var(--primary)", borderColor: "var(--primary)" }}
                  className="p-3 border-2 border-primary rounded-full text-primary transition-all"
                >
                  <social.icon className="h-6 w-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Decorative Glow */}
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <img 
                src="https://picsum.photos/seed/code/800/800" 
                alt="Coding Illustration" 
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
