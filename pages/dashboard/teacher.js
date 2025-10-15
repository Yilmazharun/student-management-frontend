import { Container, Card, Row, Col, Button, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function TeacherDashboard() {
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
        <h2 className="mb-4">Teacher Dashboard</h2>
        <p className="text-muted">Welcome, {user.email}!</p>
        
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-users fa-3x text-primary mb-3"></i>
                <h3>89</h3>
                <p className="text-muted mb-0">My Students</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-book fa-3x text-success mb-3"></i>
                <h3>5</h3>
                <p className="text-muted mb-0">My Courses</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-calendar fa-3x text-warning mb-3"></i>
                <h3>8</h3>
                <p className="text-muted mb-0">Meetings</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm">
              <Card.Body>
                <i className="fas fa-clipboard fa-3x text-danger mb-3"></i>
                <h3>34</h3>
                <p className="text-muted mb-0">Pending Grades</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="shadow-sm mb-4">
          <Card.Header className="bg-white">
            <h5 className="mb-0">My Students</h5>
          </Card.Header>
          <Card.Body>
            <Table hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Smith</td>
                  <td>john@example.com</td>
                  <td>Mathematics</td>
                  <td><span className="badge bg-success">A</span></td>
                  <td>
                    <Button variant="outline-primary" size="sm">
                      <i className="fas fa-eye"></i> View
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td>Sarah Johnson</td>
                  <td>sarah@example.com</td>
                  <td>Physics</td>
                  <td><span className="badge bg-primary">B</span></td>
                  <td>
                    <Button variant="outline-primary" size="sm">
                      <i className="fas fa-eye"></i> View
                    </Button>
                  </td>
                </tr>
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}