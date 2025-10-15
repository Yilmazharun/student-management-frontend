import { Container, Card, Row, Col, Button, Table } from 'react-bootstrap';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function AdminDashboard() {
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
      <div className="bg-danger text-white p-3">
        <Container fluid>
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="mb-0">
              <i className="fas fa-shield-alt me-2"></i>
              Admin Panel - Student Management System
            </h4>
            <Button variant="light" size="sm" onClick={handleLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </Button>
          </div>
        </Container>
      </div>

      <Container fluid className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="mb-0">Admin Dashboard</h2>
            <p className="text-muted mb-0">Welcome, {user.email}!</p>
          </div>
          <Button variant="primary">
            <i className="fas fa-plus me-2"></i>
            Create User
          </Button>
        </div>
        
        <Row className="mb-4">
          <Col md={3}>
            <Card className="text-center shadow-sm border-0" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-users fa-3x mb-3"></i>
                <h3>1,234</h3>
                <p className="mb-0">Total Users</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-user-graduate fa-3x mb-3"></i>
                <h3>856</h3>
                <p className="mb-0">Students</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-chalkboard-teacher fa-3x mb-3"></i>
                <h3>124</h3>
                <p className="mb-0">Teachers</p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3}>
            <Card className="text-center shadow-sm border-0" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white'}}>
              <Card.Body>
                <i className="fas fa-user-tie fa-3x mb-3"></i>
                <h3>54</h3>
                <p className="mb-0">Staff</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="shadow-sm border-0">
          <Card.Header className="bg-white d-flex justify-content-between align-items-center">
            <h5 className="mb-0">All Users</h5>
            <div>
              <Button variant="outline-primary" size="sm" className="me-2">
                <i className="fas fa-filter me-1"></i>
                Filter
              </Button>
              <Button variant="outline-success" size="sm">
                <i className="fas fa-download me-1"></i>
                Export
              </Button>
            </div>
          </Card.Header>
          <Card.Body className="p-0">
            <Table hover responsive className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>John Doe</td>
                  <td>john@example.com</td>
                  <td><span className="badge bg-success">STUDENT</span></td>
                  <td><span className="badge bg-success">Active</span></td>
                  <td>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      <i className="fas fa-edit"></i>
                    </Button>
                    <Button variant="outline-danger" size="sm">
                      <i className="fas fa-trash"></i>
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Jane Smith</td>
                  <td>jane@example.com</td>
                  <td><span className="badge bg-warning">TEACHER</span></td>
                  <td><span className="badge bg-success">Active</span></td>
                  <td>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      <i className="fas fa-edit"></i>
                    </Button>
                    <Button variant="outline-danger" size="sm">
                      <i className="fas fa-trash"></i>
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Bob Johnson</td>
                  <td>bob@example.com</td>
                  <td><span className="badge bg-primary">MANAGER</span></td>
                  <td><span className="badge bg-success">Active</span></td>
                  <td>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      <i className="fas fa-edit"></i>
                    </Button>
                    <Button variant="outline-danger" size="sm">
                      <i className="fas fa-trash"></i>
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