import { Container, Card, Row, Col, Button, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function ManagerDashboard() {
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
        <h2 className="mb-4">Manager Dashboard</h2>
        <p className="text-muted">Welcome, {user.email}!</p>
        
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center shadow-sm" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-user-graduate fa-3x mb-3"></i>
                <h3>456</h3>
                <p className="mb-0">Total Students</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-chalkboard-teacher fa-3x mb-3"></i>
                <h3>78</h3>
                <p className="mb-0">Total Teachers</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-book fa-3x mb-3"></i>
                <h3>34</h3>
                <p className="mb-0">Lesson Programs</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-user-tie fa-3x mb-3"></i>
                <h3>12</h3>
                <p className="mb-0">Active Advisors</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Card className="shadow-sm mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Recent Students</h5>
              </Card.Header>
              <Card.Body>
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Alice Brown</td>
                      <td>alice@example.com</td>
                      <td><span className="badge bg-success">Active</span></td>
                    </tr>
                    <tr>
                      <td>Bob Wilson</td>
                      <td>bob@example.com</td>
                      <td><span className="badge bg-success">Active</span></td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm mb-4">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Recent Teachers</h5>
              </Card.Header>
              <Card.Body>
                <Table hover responsive>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Courses</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Dr. Smith</td>
                      <td>smith@example.com</td>
                      <td>5</td>
                    </tr>
                    <tr>
                      <td>Prof. Davis</td>
                      <td>davis@example.com</td>
                      <td>3</td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}