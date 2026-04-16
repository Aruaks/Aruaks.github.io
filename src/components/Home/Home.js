import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/shots.jpg";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                你好!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <p>来到Internet就要拿出真本事</p>
                <p>分享学习生活和日志</p>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <img src={myImg} className="img-fluid rounded-circle" alt="avatar" style={{ maxHeight: "300px" }} />
            </Col>
          </Row>
        </Container>
      </Container>
    </section>
  );
}

export default Home;