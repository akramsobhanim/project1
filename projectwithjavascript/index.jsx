import React from "react";
import { Navbar, Nav, Button, Container, Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <div>
      {/* Header with Navbar */}
      <Navbar bg="light" expand="lg" className="py-3">
        <Container>
          <Button variant="outline-primary" className="me-auto">
            سبد خرید
          </Button>

          <Nav className="mx-auto gap-4">
            <Nav.Link href="#">گوشواره</Nav.Link>
            <Nav.Link href="#">دستبند</Nav.Link>
            <Nav.Link href="#">ساعت</Nav.Link>
            <Nav.Link href="#">انگشتر</Nav.Link>
            <Nav.Link href="#">گردنبند</Nav.Link>
          </Nav>

          <Button variant="primary" className="ms-auto">
            ورود به سایت
          </Button>
        </Container>
      </Navbar>

      {/* Carousel */}
      <Carousel interval={5000} fade>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://via.placeholder.com/1200x400?text=اسلاید+اول"
            alt="First slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://via.placeholder.com/1200x400?text=اسلاید+دوم"
            alt="Second slide"
          />
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://via.placeholder.com/1200x400?text=اسلاید+سوم"
            alt="Third slide"
          />
        </Carousel.Item>
      </Carousel>
    </div>
  );
}
