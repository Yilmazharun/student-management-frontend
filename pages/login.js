import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { authService } from '../services/authService';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'STUDENT'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
  
    try {
      // Try real API first
      await authService.login(formData.email, formData.password, formData.role);
      
      const routes = {
        STUDENT: '/dashboard/student',
        TEACHER: '/dashboard/teacher',
        MANAGER: '/dashboard/manager',
        ADMIN: '/dashboard/admin'
      };
      router.push(routes[formData.role]);
    } catch (err) {
      // If API fails, use mock login (for testing without backend)
      console.log('API not available, using mock login');
      
      // Mock login - works without backend
      localStorage.setItem('user', JSON.stringify({ 
        email: formData.email, 
        role: formData.role,
        name: formData.email.split('@')[0]
      }));
      
      const routes = {
        STUDENT: '/dashboard/student',
        TEACHER: '/dashboard/teacher',
        MANAGER: '/dashboard/manager',
        ADMIN: '/dashboard/admin'
      };
      router.push(routes[formData.role]);
    }
  };
  return (
    <Container className="min-vh-100 d-flex align-items-center justify-content-center">
      <Card style={{ maxWidth: '500px', width: '100%' }} className="shadow">
        <Card.Body className="p-5">
          <div className="text-center mb-4">
            <i className="fas fa-user-circle fa-3x text-primary mb-3"></i>
            <h2>Login</h2>
          </div>

          {error && (
            <Alert variant="danger" dismissible onClose={() => setError('')}>
              <i className="fas fa-exclamation-circle me-2"></i>
              {error}
            </Alert>
          )}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
                <option value="MANAGER">Manager</option>
                <option value="ADMIN">Admin</option>
              </Form.Select>
            </Form.Group>

            <Button 
              variant="primary" 
              type="submit" 
              className="w-100 mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Logging in...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Login
                </>
              )}
            </Button>

            <div className="text-center">
              <Link href="/" className="text-decoration-none">
                ← Back to Home
              </Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

