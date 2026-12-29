
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            02 / A LITTLE ABOUT ME
          </span>

          <h2>
            Beyond the <span>code.</span>
          </h2>
        </motion.div>

        <div className="about-content">

          <motion.div
            className="about-main"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="about-lead">
              I'm someone who believes that great technology
              begins with <span>curiosity</span> and grows through
              <span> creativity.</span>
            </p>

            <p className="about-description">
              I enjoy exploring the world of technology,
              understanding how things work, and transforming
              ideas into meaningful digital experiences.
              From experimenting with code to discovering
              new possibilities,
              I'm always looking for opportunities to learn,
              build and grow.
            </p>

            <p className="about-description">
              My journey is driven by a simple philosophy:
              stay curious, embrace challenges and create
              things that make a difference.
            </p>

            <a href="#contact" className="about-link">
              Get to know me
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="about-side"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="about-quote">
              <span className="quote-mark">“</span>

              <p>
                Always learning.
                <br />
                Always creating.
                <br />
                Never standing still.
              </p>

              <span className="quote-caption">
                A PERSONAL PHILOSOPHY
              </span>
            </div>

            <div className="about-details">
              <div>
                <span>01</span>
                <p>Curiosity</p>
              </div>

              <div>
                <span>02</span>
                <p>Creativity</p>
              </div>

              <div>
                <span>03</span>
                <p>Continuous Growth</p>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="about-bottom">
          <span>GETTING BETTER, ONE DAY AT A TIME.</span>
          <span>VV. — PERSONAL PORTFOLIO</span>
        </div>

      </div>
    </section>
  );
}

export default About;
