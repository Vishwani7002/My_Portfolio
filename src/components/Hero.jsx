
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

function Hero() {
  return (
    <section className="hero hero-cosmic" id="home">

      <div className="hero-container">

        {/* LEFT — INTRODUCTION */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="hero-eyebrow">
            <span className="status-dot"></span>
            DEVELOPER · CREATIVE THINKER · TECH ENTHUSIAST
          </span>

          <h1 className="hero-title">
            Hello, I'm
            <span className="hero-name">Vishwani.</span>
            <span className="hero-highlight">
              I build with purpose.
            </span>
          </h1>

          <p className="hero-description">
            Exploring the intersection of technology, creativity
            and meaningful digital experiences. Turning ideas
            into thoughtful solutions, one project at a time.
          </p>

          <div className="hero-actions">
            <a href="#work" className="hero-primary">
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="hero-secondary">
              Let's connect
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

      </div>

      <a href="#work" className="hero-scroll">
        <ArrowDown size={16} />
        SCROLL TO DISCOVER
      </a>

    </section>
  );
}

export default Hero;

