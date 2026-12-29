
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const milestones = [
  {
    number: "01",
    period: "EDUCATION",
    title: "Academic Journey",
    description:
      "Building a strong foundation in computer science, programming and technology.",
    status: "ONGOING",
  },
  {
    number: "02",
    period: "DEVELOPMENT",
    title: "Learning & Building",
    description:
      "Exploring software development, artificial intelligence and practical problem-solving.",
    status: "IN PROGRESS",
  },
  {
    number: "03",
    period: "EXPLORATION",
    title: "Projects & Experiments",
    description:
      "Turning concepts into practical projects and experimenting with emerging technologies.",
    status: "EVOLVING",
  },
  {
    number: "04",
    period: "BEYOND THE CLASSROOM",
    title: "Opportunities & Challenges",
    description:
      "Looking for opportunities to collaborate, participate in technical events and grow through new challenges.",
    status: "ONGOING",
  },
];

function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="journey-container">

        <motion.div
          className="journey-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            04 / THE JOURNEY SO FAR
          </span>

          <h2>
            Growing through <span>experience.</span>
          </h2>

          <p>
            Every experience contributes something.
            Here's a glimpse into the journey of learning,
            exploring and becoming better.
          </p>
        </motion.div>

        <div className="journey-list">
          {milestones.map((item, index) => (
            <motion.div
              className="journey-item"
              key={item.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
            >
              <div className="journey-number">
                {item.number}
              </div>

              <div className="journey-period">
                {item.period}
              </div>

              <div className="journey-details">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="journey-status">
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="journey-bottom">
          <span>THE JOURNEY IS STILL UNFOLDING.</span>
          <span>MORE TO COME <ArrowUpRight size={14} /></span>
        </div>

      </div>
    </section>
  );
}

export default Journey;
