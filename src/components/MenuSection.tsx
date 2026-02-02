import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const menuItems = [
  {
    name: "Signature Espresso",
    description: "Rich, bold, and perfectly balanced single-origin espresso",
    price: "₹180",
    image: "☕",
    category: "Hot",
  },
  {
    name: "Caramel Macchiato",
    description: "Velvety milk, espresso, and buttery caramel drizzle",
    price: "₹250",
    image: "🥛",
    category: "Hot",
  },
  {
    name: "Cold Brew Reserve",
    description: "Slow-steeped for 20 hours, smooth and refreshing",
    price: "₹220",
    image: "🧊",
    category: "Cold",
  },
  {
    name: "Hazelnut Latte",
    description: "Creamy latte infused with premium hazelnut",
    price: "₹280",
    image: "🌰",
    category: "Hot",
  },
  {
    name: "Mocha Frappe",
    description: "Chocolate, espresso, and cream blended to perfection",
    price: "₹300",
    image: "🍫",
    category: "Cold",
  },
  {
    name: "Vanilla Bean Latte",
    description: "Real Madagascar vanilla with silky steamed milk",
    price: "₹260",
    image: "🫘",
    category: "Hot",
  },
];

const MenuCard = ({ item, index }: { item: typeof menuItems[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{
        scale: 1.05,
        rotateY: 5,
        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
      }}
      className="group relative bg-card-gradient rounded-2xl p-6 border border-border/50 cursor-pointer overflow-hidden"
    >
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        initial={false}
      />

      {/* Category Badge */}
      <motion.span
        className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary"
        initial={{ opacity: 0, x: 20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {item.category}
      </motion.span>

      {/* Emoji Icon */}
      <motion.div
        className="text-6xl mb-4"
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {item.image}
      </motion.div>

      {/* Content */}
      <motion.h3
        className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.2 }}
      >
        {item.name}
      </motion.h3>

      <motion.p
        className="text-muted-foreground text-sm mb-4 line-clamp-2"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        {item.description}
      </motion.p>

      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.1 + 0.4 }}
      >
        <span className="font-display text-2xl font-bold text-primary">
          {item.price}
        </span>
        <motion.button
          className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Add to Cart
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-coffee-dark/20 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Our Menu
          </motion.span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Crafted with <span className="text-gradient">Passion</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each cup is a masterpiece, carefully prepared to deliver an
            unforgettable experience
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <MenuCard key={item.name} item={item} index={index} />
          ))}
        </div>

        {/* View Full Menu Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            className="px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(36 72% 55% / 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            View Full Menu
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
