import { motion } from "motion/react";
import { DATA } from "@/src/constants/data";
import { 
  Code2, 
  Database, 
  Layout, 
  Settings, 
  Wrench,
  Layers
} from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    icon: Layout,
    skills: DATA.skills.frontend,
    color: "bg-blue-500/10 text-blue-500 border-blue-500/20"
  },
  {
    title: "State Management",
    icon: Layers,
    skills: DATA.skills.stateManagement,
    color: "bg-purple-500/10 text-purple-500 border-purple-500/20"
  },
  {
    title: "Backend",
    icon: Code2,
    skills: DATA.skills.backend,
    color: "bg-green-500/10 text-green-500 border-green-500/20"
  },
  {
    title: "Database",
    icon: Database,
    skills: DATA.skills.database,
    color: "bg-orange-500/10 text-orange-500 border-orange-500/20"
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: DATA.skills.tools,
    color: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mono-label mb-4 block"
          >
            Technical Stack
          </motion.span>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9]"
          >
            Modern <span className="text-primary">Tools</span> for Modern <span className="text-muted-foreground">Problems</span>.
          </motion.h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] border border-border bg-card shadow-xl shadow-black/20 hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex items-center gap-5 mb-8">
                <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                  <category.icon className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-black uppercase tracking-tight">{category.title}</h4>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.span 
                    key={skill} 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (sIdx * 0.05) }}
                    className="px-4 py-2 bg-background border border-border rounded-xl text-xs font-mono font-bold uppercase text-muted-foreground hover:text-primary hover:border-primary/50 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
