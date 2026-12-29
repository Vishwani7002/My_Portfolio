
import { Download } from "lucide-react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-eyebrow">
            05 / LET'S CONNECT
          </span>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p>
            Whether it's an exciting project, a collaboration
            or simply a conversation about technology,
            I'd love to hear from you.
          </p>

          <a
            href="mailto:vishwanivenishetty03@gmail.com"
            className="contact-email"
          >
            Email me
            <span>↗</span>
          </a>

          <a
            href="/documents/Vishwani-Resume.pdf"
            download="Vishwani-Resume.pdf"
            className="contact-resume"
          >
            <Download size={17} />
            Download Resume
          </a>
        </div>

        <div className="contact-bottom">
          <div className="contact-availability">
            <span className="contact-status-dot"></span>
            OPEN TO MEANINGFUL CONNECTIONS
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/Vishwani7002"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/vishwani-v7/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
