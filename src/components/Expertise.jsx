
import { motion } from "motion/react";
import {
  Code2,
  BrainCircuit,
  Layers3,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const expertise = [
  {
    number: "01",
    title: "Development",
    subtitle: "BUILDING DIGITAL EXPERIENCES",
    description:
      "Exploring modern programming languages and web technologies to build functional, intuitive digital experiences.",
    skills: ["Python", "JavaScript", "C", 'C++', 'SQL' ,"React", "Node.js", "HTML", "CSS"],
    icon: Code2,
  },
  {
    number: "02",
    title: "AI & ML",
    subtitle: "EXPLORING INTELLIGENT SYSTEMS",
    description:
      "Learning how AI, machine learning and large language models can solve real-world problems.",
    skills: ["Python", "Machine Learning", "LLMs", "AI Integration", 'RAG', 'NLP', 'Deep Learning'],
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Tools & Technologies",
    subtitle: "WORKING WITH THE RIGHT TOOLS",
    description:
      "Building practical development workflows and becoming comfortable with modern tools and environments.",
    skills: ["VS Code", "Git", "GitHub", "Linux",'PyCharm', 'Streamlit', 'Hugging Face', 'Jupyter Notebook', 'Cursor'],
    icon: Layers3,
  },
  {
    number: "04",
    title: "CS Fundamentals",
    subtitle: "THINKING BEYOND THE OBVIOUS",
    description:
      "Approaching challenges with logical thinking, experimentation and a willingness to learn.",
    skills: ["Data Structures", "Algorithms", "OOPS", "DBMS", "OS", "Networking", "Problem Solving"],
    icon: Lightbulb,
  },
];

function Expertise() {
  return (
    <section className="expertise" id="expertise">
      <div className="expertise-container">

        <motion.div
          className="expertise-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            03 / WHAT I EXPLORE
          </span>

          <h2>
            Skills & <span>expertise.</span>
          </h2>

          <p>
            A growing collection of skills, technologies
            and ideas that shape the way I create.
          </p>
        </motion.div>

        <div className="expertise-grid">
          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="expertise-card"
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="expertise-card-top">
                  <span>{item.number}</span>
                  <Icon size={24} strokeWidth={1.3} />
                </div>

                <span className="expertise-subtitle">
                  {item.subtitle}
                </span>

                <h3>{item.title}</h3>

                <p className="expertise-description">
                  {item.description}
                </p>

                <div className="expertise-skills">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="expertise-card-bottom">
                  <span>EXPLORE & GROW</span>
                  <ArrowUpRight size={17} />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="expertise-footer">
          <span>LEARNING IS A CONTINUOUS PROCESS.</span>
          <span>04 AREAS OF INTEREST</span>
        </div>

      </div>
    </section>
  );
}

export default Expertise;
