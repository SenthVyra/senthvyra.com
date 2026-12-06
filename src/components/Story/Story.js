import React from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import { Link } from "react-router-dom";
import { AiOutlineArrowLeft } from "react-icons/ai";

const chapters = [
  {
    title: "Born in the Ruins",
    paras: [
      "I grew up in Vaddakkachchi, a village in Kilinochchi, Northern Sri Lanka.",
      "In 2009, during the final months of the civil war, I was just 10 years old. We lost our home. We ran, and we survived.",
      "Not all founders are born in boardrooms; some are born in war zones.",
    ],
  },
  {
    title: "A Mother's Mission",
    paras: [
      "My mother is a teacher, and she never allowed difficult circumstances to become an excuse to stop learning.",
      "Months after we came out of the war, while living in a refugee camp in Vavuniya, I sat the Grade 5 Scholarship Examination. I scored 164 out of 200, securing 4th place in the district, when the cut-off mark was 111. That achievement opened the doors to Jaffna Hindu College.",
      "In 2011, when I was 12, she enrolled me at IDM National Campus. I completed a Diploma in ICT while continuing my regular school education.",
    ],
  },
  {
    title: "The First Spark",
    paras: [
      "My first real exposure to technology came through my mother's iPhone 3GS in 2013. Games such as Angry Birds and Temple Run unexpectedly inspired me to explore how digital products were created.",
      "At 15, I started designing logos and creating Facebook pages for brands that existed only in my imagination. I also created my LinkedIn account that year, long before I fully understood the value of professional networking.",
    ],
  },
  {
    title: "From Biology to Code",
    paras: [
      "I studied Biological Science for my Advanced Level examinations before choosing Information Technology as my higher education pathway.",
      "At SLIIT, I pursued a B.Sc. (Hons) in Information Technology. My final-year research focused on developing AI-powered Natural Language Processing solutions for Tamil. Alongside my studies, my YouTube channel grew beyond 12,000 subscribers and taught me lessons about content creation, audience engagement and digital communities.",
    ],
  },
  {
    title: "Learning from Builders",
    paras: [
      "My professional journey began in the Research & Development Department at EWIS Career Training, followed by Bohar Solutions.",
      "At Bohar Solutions, I worked under Gajarthan Thevarajah, a SLIIT senior whose calm and thoughtful leadership influenced how I approach professional challenges. One principle stayed with me: assess the task, trust the person, and give them the opportunity to deliver.",
    ],
  },
  {
    title: "Why Not Us?",
    paras: [
      "HABB began with four friends from SLIIT: Thanushan, Thenujan, Thulaxan and me. We did not have major investors or expensive infrastructure. What we had was a shared ambition, determination, and a mentor who believed in us, Ms. Jenny Krishara.",
      "On 16 February 2025, HABB (Pvt) Ltd officially began its journey. We introduced the company at Northern Uni in Jaffna, because we wanted young people in Northern Sri Lanka to see that technology companies and global opportunities can emerge from their own communities.",
    ],
  },
  {
    title: "More Than One Lane",
    paras: [
      "Through HABB's partnership with Innovay, I took on marketing leadership for OOIVU, a hotel management SaaS platform. We developed its brand presence and took the product directly to hotel owners across Northern Sri Lanka, including the product launch at Tilko City Hotel in Jaffna.",
      "This taught me how engineering, marketing, communication and business development can work together.",
    ],
  },
  {
    title: "Giving Back to the Roots",
    paras: [
      "Through HABB EdGrow, we support education, students and communities in Northern Sri Lanka. I led the development team for U-Learn, an AI-powered personalised learning application.",
      "Our initiatives support preschools and Vavuniya Fashion Academy, where more than 200 women have graduated with skills to build independent businesses. I developed the academy's website and serve as Secretary on its board.",
    ],
  },
  {
    title: "From HABB to HABB Global",
    paras: [
      "In July 2025, our team won a Rs. 500,000 grant at Thalir 2025. In January 2026, HABB Gate went live at Arun Gym in Kilinochchi.",
      "On 21 February 2026, HABB Lanka and HABB Switzerland came together as HABB Global. By June 2026, HABB One was running at a 46-year-old workshop in Burgdorf, Switzerland.",
      "In July 2026, I stepped into the role of Chief Executive Officer of HABB Global, and I returned to Vaddakkachchi. The boy who once ran through the rice fields of Kilinochchi was now building technology used across continents. My roots and my roadmap remain connected to the same district.",
    ],
  },
];

function Story() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container className="blog-post-container">
        <Link to="/about" className="blog-link blog-post-back">
          <AiOutlineArrowLeft /> &nbsp;Back to About
        </Link>

        <h1 className="project-heading" style={{ marginTop: "20px" }}>
          My <strong className="purple">Story</strong>
        </h1>
        <p style={{ color: "#a588c0", fontStyle: "italic", fontSize: "1.1em" }}>
          Born in the ruins. Built with resilience. Rising with reason.
        </p>

        {chapters.map((c) => (
          <div key={c.title} style={{ marginBottom: "28px" }}>
            <h3 className="purple" style={{ marginBottom: "10px" }}>{c.title}</h3>
            {c.paras.map((p) => (
              <p key={p.slice(0, 40)} style={{ textAlign: "justify", lineHeight: 1.7 }}>{p}</p>
            ))}
          </div>
        ))}

        <p style={{ marginTop: "30px" }}>
          <strong className="purple">Think beyond boundaries. Build beyond borders. Create impact that lasts.</strong>
        </p>
        <Link to="/about" className="blog-link blog-post-back">
          <AiOutlineArrowLeft /> &nbsp;Back to About
        </Link>
      </Container>
    </Container>
  );
}

export default Story;
