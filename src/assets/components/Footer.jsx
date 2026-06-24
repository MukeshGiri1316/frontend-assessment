import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiDribbble,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import { SiBehance, SiX } from "react-icons/si";

export default function Footer() {
  return (
    <section className="w-full bg-bg py-28 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-white/85 tracking-wide text-xl">WANT TO COLLABORATE?</p>

          <h2 className="text-[64px] md:text-[120px] leading-[0.9] font-semibold text-white mt-4">
            LET’S TALK
          </h2>

          <button className="mt-10 inline-flex items-center gap-4 font-semibold bg-accent text-bg px-8 py-4 rounded-full group transition-all duration-300 hover:shadow-glow">
            <span className="text-sm">Contact form</span>

            <span className="w-10 h-10 flex items-center justify-center bg-white text-text rounded-full transition-transform duration-300 group-hover:translate-x-1 cursor-pointer">
              <FiArrowRight />
            </span>
          </button>
        </motion.div>

        <div className="mt-20 grid md:grid-cols-3 gap-12">
          <div>
            <p className="text-white/85 text-sm mb-4">
              WANT TO ASK SOMETHING?
            </p>
            <p className="text-white">team@wondermakers.digital</p>
            <p className="text-white mt-2">+420 603 410 127</p>
          </div>

          <div>
            <p className="text-white/85 text-sm mb-4">WANT TO VISIT US?</p>
            <p className="text-white">Mezibranska 1668/5, New town</p>
            <p className="text-white mt-2">1110 00 Prague 1</p>
            <p className="text-white mt-2">Czech Republic</p>
          </div>

          <div>
            <p className="text-white/85 text-sm mb-4">STAY IN THE LOOP</p>

            <div className="flex flex-wrap gap-4">
              {[FiDribbble, SiBehance, FiInstagram, FiLinkedin, SiX].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-surface border border-border-soft text-text-muted hover:text-text hover:bg-accent transition-all duration-300 cursor-pointer"
                  >
                    <Icon />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/80">
          <p>
            Map Mezibranska 1668/5 New Town, 110 00 Prague 1, Czech Republic
          </p>

          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">
              Privacy policy
            </span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
            <span>|</span>
            <span>ICO: 17844576</span>
            <span>DIC: CZ17844576</span>
          </div>
        </div>
      </div>
    </section>
  );
}
