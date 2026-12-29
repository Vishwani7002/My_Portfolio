
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const projects = [
  {
    number: "01",
    category: "MACHINE LEARNING & PREDICTIVE ANALYTICS",
    title: "Demand forecasting with Time Series",
    description:
      "A deep learning-powered forecasting system that predicts future retail demand using Temporal Fusion Transformers, helping businesses optimise inventory and make data-driven decisions.",
    year: "2026",
    tags: ['Python', 'PyTorch Forecasting', 'Temporal Fusion Transformers (TFT)', 'FastAPI', 'MLflow', 'Optuna'],
    link: "https://github.com/Vishwani7002/Demand-Forecasting-with-Time-Series",
  }, 
  {
    number: "02",
    category: "NLP & DEEP LEARNING",
    title: "DistilBERT Sentiment Analysis",
    description:
      "An NLP application that classifies Amazon customer reviews into positive, negative and neutral sentiments using a fine-tuned DistilBERT model, delivering fast and accurate predictions.",
    year: "2026",
    tags: ['Python', 'PyTorch', 'Hugging Face Transformers', 'FastAPI'],
    link: "https://github.com/Vishwani7002/Sentiment-analysis",
  },
  {
    number: "03",
    category: "FULL-STACK DEVELOPMENT",
    title: "Smart Campus : Resouce Management System",
    description:
      "A smart campus booking platform that manages rooms and shared resources, prevents double bookings through database-level concurrency control, and streamlines resource allocation.",
    year: "2026",
    tags: ['Python', 'Flask', 'SQLite', 'SQL', 'REST APIs', 'JavaScript'],
    link: "https://github.com/Vishwani7002/smart-campus-resource-management",
  }, {
    number: "04",
    category: "GEN AI & NLP",
    title: "Legal Lens",
    description:
      "An AI-powered legal document assistant that simplifies complex legal language, highlights potentially risky clauses, and helps users better understand the documents they read.",
    year: "2026",
    tags: ['Python', 'FastAPI', 'NLP', 'RAG'],
    link: "https://github.com/Vishwani7002/legallens",
  },  ];



function Projects() {
  return (
    <section className="projects" id="work">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="section-eyebrow">
              01 / SELECTED WORK
            </span>

            <h2 className="projects-title">
              Things I've <span>created.</span>
            </h2>
          </div>

          <p className="projects-intro">
            A collection of ideas, experiments and projects
            shaped by curiosity and a passion for technology.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.a
              href={project.link}
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-main">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="project-meta">
                <span>{project.year}</span>

                <span className="project-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="projects-footer">
          <span>MORE IDEAS. MORE POSSIBILITIES.</span>
          <span>03 SELECTED PROJECTS</span>
        </div>

      </div>
    </section>
  );
}

export default Projects;
