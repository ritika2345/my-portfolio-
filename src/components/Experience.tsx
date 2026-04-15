import { motion } from "motion/react";
import { DATA } from "@/src/constants/data";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mono-label mb-4 block"
            >
              Expertise Timeline
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]"
            >
              Professional <span className="text-primary">Journey</span>.
            </motion.h3>
          </div>
          
          <div className="space-y-12">
            {DATA.experience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-10 md:p-12 rounded-[2.5rem] border border-border bg-card shadow-xl shadow-black/10 group hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                  <div>
                    <h4 className="text-3xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{exp.company}</h4>
                    <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest mt-2 font-bold">{exp.role}</p>
                  </div>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="font-mono text-[10px] uppercase tracking-widest text-primary border border-primary/30 px-5 py-2 rounded-full bg-primary/5 font-bold"
                  >
                    {exp.period}
                  </motion.span>
                </div>

                <ul className="space-y-5">
                  {exp.description.map((item, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex items-start gap-5 text-muted-foreground leading-relaxed text-lg"
                    >
                      <div className="mt-2.5 w-2 h-2 bg-primary/40 rounded-full shrink-0 group-hover:bg-primary transition-colors" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
