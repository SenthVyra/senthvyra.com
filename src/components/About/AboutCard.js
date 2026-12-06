import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi Everyone, I am <span className="purple">Senthalan Vyravanathan</span>, widely known as <span className="purple">Senth Vyra</span>, from <span className="purple">Sri Lanka.</span>
            <br />
            I am an <b className="purple">entrepreneur, software engineer and technology leader</b>. My journey started in 2020 as a YouTube content creator and grew into software engineering, marketing and entrepreneurship.
            <br />
            <br />
            I am the <b className="purple">Chief Executive Officer of HABB Global</b>, a company I co-founded in February 2025 with three friends from SLIIT. I believe technology should not simply make businesses faster; it should create opportunities, empower people and strengthen communities.
          </p>
          
          <ul>
            <li className="about-activity">
              <ImPointRight /> Leading & Scaling HABB Global
            </li>
            <li className="about-activity">
              <ImPointRight /> Building Cloud & AI Products
            </li>
            <li className="about-activity">
              <ImPointRight /> Empowering Northern Sri Lanka
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Think beyond boundaries. Build beyond borders. Create impact that lasts."{" "}
          </p>
          <footer className="blockquote-footer">Senthalan Vyravanathan</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;