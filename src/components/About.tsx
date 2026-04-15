import { motion } from "motion/react";
import { DATA } from "@/src/constants/data";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, MapPin, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="mono-label mb-6 block">About & Vision</span>
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-10 leading-[0.9]">
              Building the <span className="text-primary">future</span> of the web, one pixel at a time.
            </h3>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12">
              {DATA.summary} I specialize in building scalable frontend architectures with a focus on UX and performance. MCA graduate from Banasthali Vidyapith with a CGPA of 7.8.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: MapPin, label: "Location", value: DATA.location },
                { icon: GraduationCap, label: "Education", value: "MCA, Banasthali Vidyapith" },
                { icon: Award, label: "Achievement", value: "3rd Rank Holder B.Sc IT" }
              ].map((item, idx) => (
                <motion.div 
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (idx * 0.1) }}
                  className="flex items-start gap-5"
                >
                  <div className="p-4 bg-secondary border border-border rounded-2xl text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block mb-1">{item.label}</span>
                    <p className="font-bold text-foreground">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-border bg-secondary p-4">
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/programming/800/800" 
                  alt="Programming" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-6 md:-right-12 bg-primary text-primary-foreground p-8 rounded-[2rem] shadow-2xl shadow-primary/40"
            >
              <div className="text-5xl font-black mb-1">8+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-black opacity-80 leading-tight">Months of<br/>Experience</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
