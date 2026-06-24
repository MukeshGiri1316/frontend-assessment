import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const services = [
  "Product Strategy",
  "UX/UI Design",
  "3D, Motion & Immersive Design",
  "Creative Frontend & App Engineering",
  "Backend, CMS & System Engineering",
  "Web3 & On-Chain Engineering",
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export default function ServicesSection() {
  return (
    <section className="w-full py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-7xl md:text-9xl leading-[0.9] font-semibold tracking-tight text-text">
            OUR <br /> SERVICES
          </h2>

          <p className="mt-6 max-w-md text-text-muted text-lg leading-relaxed">
            From strategy to deployment. We provide full-scope delivery or
            targeted expertise to solve your specific design and technical
            challenges.
          </p>

          <button className="mt-8 flex items-center gap-4 bg-text text-white px-6 py-3 rounded-full group transition-all duration-300 cursor-pointer">
            <span className="text-sm">Explore Services</span>

            <span className="w-10 h-10 flex items-center justify-center bg-accent text-bg rounded-full transform transition-transform duration-300 group-hover:translate-x-1">
              <FiArrowRight />
            </span>
          </button>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group flex items-center gap-5 bg-white rounded-xl px-6 py-5 transition-all duration-300 hover:bg-elevated hover:border-border hover:-translate-y-1 hover:shadow-subtle cursor-pointer"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-text text-white text-sm font-medium transition-all duration-300 group-hover:bg-accent group-hover:text-bg">
                {(i + 1).toString().padStart(2, "0")}
              </div>

              <p className="text-text-muted text-base md:text-lg transition-colors duration-300 group-hover:text-white">
                {service}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
