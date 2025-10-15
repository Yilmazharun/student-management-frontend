import { Container, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();

  return (
    <Container className="min-vh-100 d-flex flex-column align-items-center justify-content-center">
      <div className="text-center">
        <i className="fas fa-graduation-cap fa-5x text-primary mb-4"></i>
        <h1 className="display-3 fw-bold mb-3">Student Management System</h1>
        <p className="lead text-muted mb-5">
          Manage your educational institution with ease
        </p>
        <div className="d-flex gap-3 justify-content-center">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => router.push('/login')}
          >
            <i className="fas fa-sign-in-alt me-2"></i>
            Login
          </Button>
          <Button 
            variant="success" 
            size="lg"
            onClick={() => router.push('/register')}
          >
            <i className="fas fa-user-plus me-2"></i>
            Register
          </Button>
        </div>
      </div>
    </Container>
  );
}