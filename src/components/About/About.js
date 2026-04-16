import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About() {
  return (
    <Container fluid className="about-section text-center">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              关于 <strong className="about-color">我</strong>
            </h1>
            <p style={{ textAlign: "justify" }}>
              Email: aruaks [at] 163.com
              <br />
              建立这个博客的初衷是记录成长。
            </p>
            <ul>
              <li className="about-activity">


              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default About;