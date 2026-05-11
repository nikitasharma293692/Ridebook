import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Outlet, useNavigate } from 'react-router-dom';
import Header from '../header/index.jsx';

const SidebarContainer = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Container fluid style={{ height: '100vh', backgroundColor: '#fcfaf5', padding: 0 }}>
      <Row className="h-100 g-0">
        
        
        <Col style={{ flex: '0 0 250px', maxWidth: '250px', backgroundColor: '#fff', borderRight: '1px solid #e0e0e0' }}>
          <Header/> 
        </Col>

        <Col className="d-flex flex-column vh-100">
          
          
          <div className="d-flex justify-content-end align-items-center p-3" style={{ height: '70px' }}>
            <button className="sign-out-btn" onClick={handleSignOut}>
              Sign out
            </button>
          </div>
          
          
          <div className="flex-grow-1 overflow-auto p-4">
            <Outlet /> 
          </div>
          
        </Col>
      </Row>
    </Container>
  );
};

export default SidebarContainer;