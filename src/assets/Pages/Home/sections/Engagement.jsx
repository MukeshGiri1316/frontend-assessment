import { motion } from "framer-motion";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import Diamond from '../../../components/Diamond'

export default function EngagementModels() {
  return (
    <section className="w-full py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-[48px] md:text-[64px] leading-tight font-semibold text-text">
          ENGAGEMENT <br /> MODELS
        </h2>

        <p className="mt-4 text-text-muted max-w-md mx-auto">
          Our engagement models are designed for flexibility, allowing us to
          adapt each partnership to your product and team structure.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-2 items-stretch">
        <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <Diamond size={70}/>
        </div>
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-white rounded-xl p-8 flex flex-col justify-between"
        >
          <div className="mb-25">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl md:text-3xl font-semibold text-text max-w-xs">
                END-TO-END <br /> PRODUCT DELIVERY
              </h3>
              <span className="text-text-muted text-xl">01</span>
            </div>

            <p className="mt-4 text-text-muted max-w-sm">
              We take full ownership of the product lifecycle – from discovery
              to a scalable digital product.
            </p>
          </div>

          <ul className="mt-8 space-y-8">
            {[
              "Senior cross-functional team",
              "Discovery to delivery ownership",
              "Autonomous process management",
              "Defined product strategy and roadmap",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-text-muted">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-text text-accent text-xs">
                  <FiCheck />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-accent text-bg rounded-xl p-8 flex flex-col justify-between shadow-glow"
        >
          <div className="mb-25">
            <div className="flex justify-between items-start">
              <h3 className="text-2xl md:text-3xl font-semibold max-w-xs">
                EMBEDDED <br /> EXPERTISE
              </h3>
              <span className="text-xl">02</span>
            </div>

            <p className="mt-4 max-w-sm">
              Our senior specialists integrate directly into your team to fill
              expertise gaps or accelerate delivery.
            </p>
          </div>

          <ul className="mt-8 space-y-8">
            {[
              "Direct integration of senior experts",
              "Matches your internal workflow",
              "Fills specific expertise gaps",
              "Flexible and scalable team growth",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-bg text-accent text-xs">
                  <FiCheck />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="mt-12 flex justify-center">
        <button className="flex items-center gap-4 bg-text text-white px-6 py-3 rounded-full group hover:shadow-glow transition-all duration-300 cursor-pointer">
          <span className="text-sm">Contact us</span>
          <span className="w-10 h-10 flex items-center justify-center bg-accent text-bg rounded-full group-hover:translate-x-1 transition-transform">
            <FiArrowRight />
          </span>
        </button>
      </div>
    </section>
  );
}
