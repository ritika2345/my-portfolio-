import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DATA } from "@/src/constants/data";

const NAV_ITEMS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.a 
          href="#" 
          className="text-2xl font-bold tracking-tighter"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {DATA.name.split(' ')[0]}<span className="text-primary">.</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item, idx) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              {item.name}
            </motion.a>
          ))}
          <Button nativeButton={false} render={<a href="#contact">Hire Me</a>} className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 font-bold uppercase text-xs tracking-widest shadow-lg shadow-primary/20" />
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden items-center gap-2">
          <Sheet>
            <SheetTrigger render={
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            } />
            <SheetContent side="right" className="w-full bg-background border-l border-border">
              <div className="flex flex-col gap-10 mt-20 px-6">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-4xl font-black uppercase tracking-tighter hover:text-primary transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
                <Button nativeButton={false} render={<a href="#contact">Hire Me</a>} className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full w-full py-8 text-xl font-black uppercase shadow-xl shadow-primary/20" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
