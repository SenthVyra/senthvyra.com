import React from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const experience = [
  {
    role: "Chief Executive Officer & Co-Founder",
    org: "HABB Global (Pvt) Ltd",
    period: "July 2026 – Present",
    points: [
      "Lead company strategy, business development, partnerships and product direction.",
      "Oversee the HABB Cloud ecosystem and lead engineering teams and interns.",
    ],
  },
  {
    role: "Software Engineer",
    org: "HABB Global",
    period: "March 2025 – Present",
    points: [
      "Develop web platforms using React.js, MERN Stack and Laravel.",
      "Contribute to architecture, development, deployment and product releases.",
    ],
  },
  {
    role: "Co-Founder",
    org: "24hours.lk",
    period: "October 2026 – Present",
    points: ["Co-build Sri Lanka's unified services and booking platform."],
  },
  {
    role: "Host",
    org: "7RAA Studio",
    period: "November 2026 – Present",
    points: ["Host conversations on technology, business and growth."],
  },
  {
    role: "Board Secretary",
    org: "Vavuniya Fashion Academy",
    period: "November 2025 – Present",
    points: [
      "Represent HABB on the academy's board and developed its website, vavuniyafa.com.",
    ],
  },
  {
    role: "Development Lead",
    org: "HABB EdGrow",
    period: "2025 – Present",
    points: [
      "Led the development team for U-Learn, an AI-powered personalised learning web app.",
    ],
  },
  {
    role: "Technical Lead (Contract)",
    org: "HABB Switzerland",
    period: "January 2026 – October 2026",
    points: ["Led technical delivery and coordination for Swiss operations, remotely."],
  },
  {
    role: "Marketing Lead (Contract)",
    org: "Innovay – OOIVU",
    period: "October 2025 – January 2026",
    points: [
      "Led marketing for OOIVU, a hotel management SaaS, including product demos and market development across Northern Sri Lanka.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Bohar Solutions",
    period: "October 2023 – February 2025",
    points: [
      "Associate Software Engineer, promoted to Software Engineer. Built web apps with React.js, Laravel, Livewire and WordPress, including an e-commerce app on Laravel 11 and Livewire 3.",
    ],
  },
  {
    role: "Software Engineering Intern – Research & Development",
    org: "EWIS Career Training (Pvt) Ltd",
    period: "March 2023 – September 2023",
    points: [
      "Developed HR modules (employee, leave, payroll) for the ECTC HRM System and the ECTC Lecture Payment System.",
      "Worked on design, development, testing and user training for the Akari System.",
    ],
  },
  {
    role: "Digital Marketing (Part-time)",
    org: "Multivisa Service Canada",
    period: "December 2022 – September 2023",
    points: ["Supported digital marketing and online brand development."],
  },
  {
    role: "YouTube Creator",
    org: "Senth Vyra",
    period: "June 2020 – December 2022",
    points: ["Grew a channel beyond 12,000 subscribers and joined the YouTube Partner Program in 2022."],
  },
];

const education = [
  {
    title: "B.Sc. (Hons) in Information Technology",
    org: "Sri Lanka Institute of Information Technology (SLIIT)",
    period: "June 2020 – September 2024",
    note: "Final-year research on Tamil NLP and AI-powered language technologies.",
  },
  {
    title: "G.C.E. Advanced Level – Biological Science",
    org: "PCC",
    period: "2016 – 2019",
  },
  {
    title: "Diploma in ICT",
    org: "IDM National Campus",
    period: "2011 – 2013",
    note: "Completed alongside regular school education.",
  },
  {
    title: "G.C.E. Ordinary Level",
    org: "Jaffna Hindu College",
    period: "2010 – 2015",
  },
];

const achievements = [
  "Rs. 500,000 Thalir 2025 Seed Grant (David Pieris Group), 2025",
  "Verified Google Knowledge Panel, 2025",
  "YouTube Partner Program, 2022",
  "Grade 5 Scholarship – 164/200, 4th in district, 2009",
];

const speaking = [
  "Commercial Bank of Ceylon – Northern Region Staff Connect, Guest Speaker (December 2026)",
  "SiGMA South Asia 2026, Colombo – VIP Guest (December 2026)",
  "OmKaarya Launch 2026 by Pepulux, Jaffna – Invited Guest and Speaker (November 2026)",
  "HABB Company Launch, Northern Uni, Jaffna – Co-Founder (February 2025)",
];

function Entry({ title, org, period, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <h5 style={{ marginBottom: "2px", color: "#fff" }}>{title}</h5>
      <div style={{ color: "#c770f0" }}>{org}</div>
      <div style={{ color: "#a588c0", fontSize: "0.9em", marginBottom: "6px" }}>{period}</div>
      {children}
    </div>
  );
}

function Background() {
  return (
    <Container className="background-section" style={{ paddingBottom: "40px" }}>
      <h1 className="project-heading" style={{ textAlign: "center" }}>
        Work <strong className="purple">Background</strong>
      </h1>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <Button as={Link} to="/story" variant="primary">Read My Story</Button>
      </div>
      <Row>
        <Col md={7}>
          <Card className="quote-card-view">
            <Card.Body>
              <h3 className="purple" style={{ marginBottom: "20px" }}>Experience</h3>
              {experience.map((job) => (
                <Entry key={`${job.role}-${job.org}`} title={job.role} org={job.org} period={job.period}>
                  <ul style={{ paddingLeft: "18px", marginBottom: 0 }}>
                    {job.points.map((p) => (
                      <li key={p} style={{ textAlign: "justify" }}>{p}</li>
                    ))}
                  </ul>
                </Entry>
              ))}
            </Card.Body>
          </Card>
        </Col>

        <Col md={5}>
          <Card className="quote-card-view" style={{ marginBottom: "24px" }}>
            <Card.Body>
              <h3 className="purple" style={{ marginBottom: "20px" }}>Education</h3>
              {education.map((ed) => (
                <Entry key={ed.title} title={ed.title} org={ed.org} period={ed.period}>
                  {ed.note && <p style={{ marginBottom: 0 }}>{ed.note}</p>}
                </Entry>
              ))}
            </Card.Body>
          </Card>

          <Card className="quote-card-view" style={{ marginBottom: "24px" }}>
            <Card.Body>
              <h3 className="purple" style={{ marginBottom: "16px" }}>Achievements</h3>
              <ul style={{ paddingLeft: "18px", marginBottom: 0 }}>
                {achievements.map((a) => (
                  <li key={a} style={{ marginBottom: "6px" }}>{a}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>

          <Card className="quote-card-view" style={{ marginBottom: "24px" }}>
            <Card.Body>
              <h3 className="purple" style={{ marginBottom: "16px" }}>Speaking & Events</h3>
              <ul style={{ paddingLeft: "18px", marginBottom: 0 }}>
                {speaking.map((s) => (
                  <li key={s} style={{ marginBottom: "6px" }}>{s}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>

          <Card className="quote-card-view">
            <Card.Body>
              <h3 className="purple" style={{ marginBottom: "16px" }}>Languages</h3>
              <p style={{ marginBottom: "6px" }}>Tamil – Native</p>
              <p style={{ marginBottom: "6px" }}>Sinhala – Professional Working Proficiency</p>
              <p style={{ marginBottom: 0 }}>English – Working Proficiency</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Background;
