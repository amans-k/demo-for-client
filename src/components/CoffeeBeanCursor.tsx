import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Bean {
  id: number;
  x: number;
  y: number;
}

const CoffeeBeanCursor = () => {
  const [beans, setBeans] = useState<Bean[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let beanId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovering) return;
      
      const newBean: Bean = {
        id: beanId++,
        x: e.clientX,
        y: e.clientY,
      };

      setBeans((prev) => [...prev.slice(-8), newBean]);
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => {
      setIsHovering(false);
      setBeans([]);
    };

    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      heroSection.addEventListener("mousemove", handleMouseMove);
      heroSection.addEventListener("mouseenter", handleMouseEnter);
      heroSection.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (heroSection) {
        heroSection.removeEventListener("mousemove", handleMouseMove);
        heroSection.removeEventListener("mouseenter", handleMouseEnter);
        heroSection.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [isHovering]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      <AnimatePresence>
        {beans.map((bean) => (
          <motion.div
            key={bean.id}
            initial={{ opacity: 1, scale: 1, x: bean.x - 8, y: bean.y - 8 }}
            animate={{ opacity: 0, scale: 0.5, y: bean.y + 20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute w-4 h-4 text-primary"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <ellipse cx="12" cy="12" rx="6" ry="10" transform="rotate(15 12 12)" />
              <path d="M12 4 C10 8 10 16 12 20" stroke="hsl(var(--espresso))" strokeWidth="1" fill="none" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default CoffeeBeanCursor;
