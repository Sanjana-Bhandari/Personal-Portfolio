import { Col, Container, Row } from "react-bootstrap";
import { Newsletter } from "./Newsletter";
import { FaLinkedin, FaFacebookF, FaInstagram, FaGithub, FaArrowUp } from "react-icons/fa";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <Container>
        <Newsletter />

        <Row className="footer-main align-items-start gy-4">
          {/* Brand & Short Intro */}
          <Col xs={12} md={5}>
            <h3 className="footer-brand">Sanjana<span>.</span></h3>
            <p className="footer-desc">
              MERN Stack Developer building responsive, scalable, and
              user-friendly full-stack web applications with React, Node.js,
              Express &amp; MongoDB.
            </p>
          </Col>

          {/* Quick Links */}
          <Col xs={6} md={3}>
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#connect">Contact</a></li>
            </ul>
          </Col>

          {/* Social & Connect */}
          <Col xs={6} md={4} className="text-md-end">
            <h5 className="footer-heading">Connect With Me</h5>
            <div className="social-icon d-flex justify-content-start justify-content-md-end gap-2 mt-2">
              <a
                href="https://www.linkedin.com/in/sanjana-kumari-9930ab3a2/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="social-icon-item" />
              </a>
              <a
                href="https://www.facebook.com/sanjana.bhandari.7528"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF className="social-icon-item" />
              </a>
              <a
                href="https://www.instagram.com/sanjana_b22/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram className="social-icon-item" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub className="social-icon-item" />
              </a>
            </div>
            <p className="footer-location mt-3">Lucknow, Uttar Pradesh, India</p>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <Row className="footer-bottom align-items-center">
          <Col xs={12} sm={8} className="text-center text-sm-start">
            <p className="mb-0">
              © {new Date().getFullYear()} Sanjana Kumari. All Rights Reserved.
            </p>
          </Col>
          <Col xs={12} sm={4} className="text-center text-sm-end mt-2 mt-sm-0">
            <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
              <FaArrowUp /> Top
            </button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};