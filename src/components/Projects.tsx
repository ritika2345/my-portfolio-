import { motion } from "motion/react";
import { DATA } from "@/src/constants/data";
import { Github, ExternalLink, ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mono-label mb-4 block"
            >
              Selected Works
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]"
            >
              Building <span className="text-primary">Solutions</span> for the <span className="text-muted-foreground">Real World</span>.
            </motion.h3>
          </div>
          <Button nativeButton={false} render={
            <a href={DATA.github} target="_blank" rel="noreferrer">
              View All GitHub
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          } variant="outline" className="rounded-full px-10 h-14 font-bold uppercase tracking-widest border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all shadow-lg shadow-primary/10 group" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {DATA.projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden rounded-[2.5rem] border border-border bg-card mb-8 shadow-2xl shadow-black/20">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                  <div className="flex gap-4">
                    <Button nativeButton={false} render={<a href={project.github} target="_blank" rel="noreferrer"><Github className="h-5 w-5" /></a>} size="icon" className="rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform" />
                    <Button nativeButton={false} render={<a href="#" target="_blank" rel="noreferrer"><ExternalLink className="h-5 w-5" /></a>} size="icon" className="rounded-full bg-white text-black hover:scale-110 transition-transform" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 px-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{project.title}</h4>
                  <ArrowUpRight className="h-6 w-6 text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0" />
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.tech.map((t) => (
                    <span key={t} className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary/80">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
