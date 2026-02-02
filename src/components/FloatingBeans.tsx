import { motion } from "framer-motion";

const FloatingBeans = () => {
  const beans = [
    { size: 20, left: "10%", delay: 0, duration: 8 },
    { size: 16, left: "25%", delay: 1, duration: 10 },
    { size: 24, left: "40%", delay: 2, duration: 7 },
    { size: 18, left: "60%", delay: 0.5, duration: 9 },
    { size: 22, left: "75%", delay: 1.5, duration: 8 },
    { size: 14, left: "90%", delay: 2.5, duration: 11 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {beans.map((bean, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/20"
          style={{ left: bean.left, top: "20%" }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            delay: bean.delay,
            ease: "easeInOut",
          }}
        >
          <svg
            width={bean.size}
            height={bean.size * 1.5}
            viewBox="0 0 24 36"
            fill="currentColor"
          >
            <ellipse cx="12" cy="18" rx="10" ry="16" />
            <path
              d="M12 4 C8 12 8 24 12 32"
              stroke="hsl(var(--espresso))"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingBeans;
