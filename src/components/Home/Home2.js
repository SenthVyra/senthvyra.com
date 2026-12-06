import React from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { AiFillInstagram, AiFillYoutube, AiOutlineFacebook, AiOutlineGoogle, AiOutlineMail } from "react-icons/ai";
import { CgWebsite } from "react-icons/cg";
import { FaLinkedinIn } from "react-icons/fa";
import Tilt from "react-parallax-tilt";
import myImg from "../../Assets/avatar.jpg";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em", fontWeight: "bold" }}>
              Hi there! I'm <span className="purple">Senthalan Vyravanathan</span> <span style={{ fontSize: "0.6em", color: "#a588c0" }}>(Senth Vyra)</span>
            </h1>
            <p className="home-about-body">
              I'm an <b className="purple">entrepreneur, software engineer and technology leader</b> passionate about building meaningful digital products and creating opportunities beyond geographical boundaries. 🚀
              <br />
              <br />
              I am the <b className="purple">Chief Executive Officer of HABB Global</b>, a cloud-based technology company building business solutions for Sri Lanka and international markets. I also co-build <b className="purple">24hours.lk</b> and host <b className="purple">7RAA Studio</b>.
              <br />
              <br />
              I studied Information Technology at <b className="purple">SLIIT</b> and began my career at EWIS Career Training and Bohar Solutions, working on <b className="purple">React, MERN and Laravel</b>. My journey started in 2020 as a YouTube creator, and grew into software engineering, marketing and company leadership.
              <br />
              <br />
              <i><b className="purple">Build meaningful things. Empower people. Create opportunities without boundaries.</b></i> 💡
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect</span> with me
            </p>
            <ul className="home-about-social-links">
              {/* <li className="social-icons">
                <a
                  href="https://github.com/SenthVyra"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li> */}
              <li className="social-icons">
                <a
                  href="https://www.facebook.com/SenthVyra"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineFacebook />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/SenthVyra/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/SenthVyra"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.youtube.com/senth"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillYoutube />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href=" https://g.co/kgs/7JMXoiH "
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineGoogle />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:senth@habbglobal.com"
                  className="icon-colour home-social-icons"
                >
                  <AiOutlineMail />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://habbglobal.com"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <CgWebsite />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>

      {/* Quick Message Button */}
      <div className="quick-message-btn-container" style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <Button
          href="https://iam.senthvyra.com/#contact"
          target="_blank"
          rel="noreferrer"
          variant="danger"
          style={{
            fontSize: "18px",
            padding: "10px 20px",
            borderRadius: "30px",
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          Contact Me
        </Button>
      </div>
    </Container>
  );
}

export default Home2;
