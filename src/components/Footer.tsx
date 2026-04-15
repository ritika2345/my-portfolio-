import { DATA } from "@/src/constants/data";
import { Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-2xl font-black tracking-tighter uppercase">
            RT <span className="text-primary">/</span> {year}
          </div>
          
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Crafted with</span>
            <div className="w-2 h-2 bg-primary" />
            <span>by {DATA.name}</span>
          </div>
          
          <div className="flex items-center gap-10">
            <a href={DATA.github} target="_blank" rel="noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">GitHub</a>
            <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
            <a href={`mailto:${DATA.email}`} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
