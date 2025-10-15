import { Container, Card, Row, Col, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function StudentDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      router.push('/login');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) return null;

  return (
    <>
      <div className="bg-primary text-white p-3">
        <Container fluid>
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">
              <i className="fas fa-graduation-cap me-2"></i>
              Student Management System
            </h4>
            <Button variant="light" size="sm" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </Button>
          </div>
        </Container>
      </div>

      <Container fluid className="p-4">
        <h2 className="mb-4">Student Dashboard</h2>
        <p className="text-muted">Welcome, {user.email}!</p>
        
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-book fa-3x text-primary mb-3"></i>
                <h3>6</h3>
                <p className="text-muted mb-0">Enrolled Courses</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-star fa-3x text-warning mb-3"></i>
                <h3>3.5</h3>
                <p className="text-muted mb-0">GPA</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-clock fa-3x text-danger mb-3"></i>
                <h3>3</h3>
                <p className="text-muted mb-0">Upcoming Exams</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-certificate fa-3x text-success mb-3"></i>
                <h3>45</h3>
                <p className="text-muted mb-0">Credits</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="shadow-sm">
          <Card.Header className="bg-white">
            <h5 className="mb-0">My Courses</h5>
          </Card.Header>
          <Card.Body>
            <p className="text-muted">Your enrolled courses will appear here.</p>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}