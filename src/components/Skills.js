import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Container, Row, Col } from "react-bootstrap";

import html from "../assets/img/html.png";
import css1 from "../assets/img/css1.png";
import javascript1 from "../assets/img/javascript1.png";
import react2 from "../assets/img/react2.png";
import bootstrap1 from "../assets/img/bootstrap1.png";
import tailwind2 from "../assets/img/tailwind2.png";
import github3 from "../assets/img/github3.png";
import uiux1 from "../assets/img/ui-ux1.png";

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <section className="skills" id="skills">
      <Container>
        <Row>
          <Col>
            <div className="skill-bx">
              <h2>Skills</h2>
              <p>
                I am a MERN Stack Developer experienced in building full-stack
                web applications using MongoDB, Express.js, React.js, and
                Node.js alongside HTML5, CSS3, JavaScript (ES6+), Tailwind CSS,
                Bootstrap, and RESTful APIs. I focus on clean architecture,
                reliable backend logic, and responsive, intuitive user
                experiences from database to UI.
              </p>

              <Carousel
                responsive={responsive}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={2000}
                className="skill-slider"
              >
                <div className="item">
                  <img src={react2} alt="React.js" />
                  <h5>REACT.JS</h5>
                </div>

                <div className="item">
                  <img src={javascript1} alt="Node.js & Express" />
                  <h5>NODE.JS &amp; EXPRESS</h5>
                </div>

                <div className="item">
                  <img src={github3} alt="MongoDB & Git" />
                  <h5>MONGODB &amp; GIT</h5>
                </div>

                <div className="item">
                  <img src={html} alt="REST APIs & HTML5" />
                  <h5>REST APIs &amp; HTML5</h5>
                </div>

                <div className="item">
                  <img src={tailwind2} alt="Tailwind CSS" />
                  <h5>TAILWIND CSS</h5>
                </div>

                <div className="item">
                  <img src={bootstrap1} alt="Bootstrap" />
                  <h5>BOOTSTRAP</h5>
                </div>

                <div className="item">
                  <img src={css1} alt="CSS3 & Responsive UI" />
                  <h5>CSS3 &amp; UI</h5>
                </div>

                <div className="item">
                  <img src={uiux1} alt="Full-Stack Architecture & UX" />
                  <h5>FULL-STACK &amp; UX</h5>
                </div>
              </Carousel>
            </div>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-left"
        alt="Background Shape"
      />
    </section>
  );
};